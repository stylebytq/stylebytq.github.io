package pk.smaa.stylebytq;

import android.content.ContentResolver;
import android.content.Intent;
import android.database.Cursor;
import android.net.Uri;
import android.os.Parcelable;
import android.provider.OpenableColumns;

import com.getcapacitor.JSArray;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.io.OutputStream;
import java.util.ArrayList;
import java.util.List;

/** Takes a chat (or photos) that the owner shares to this app from WhatsApp and hands copies to the import page. */
@CapacitorPlugin(name = "Inbox")
public class InboxPlugin extends Plugin {
    private static final long MOST = 250L * 1024 * 1024;
    private final List<Uri> wait = new ArrayList<Uri>();

    @Override
    public void load() { keep(getActivity().getIntent()); }

    @Override
    protected void handleOnNewIntent(Intent i) { super.handleOnNewIntent(i); keep(i); }

    private synchronized void keep(Intent i) {
        if (i == null || (i.getFlags() & Intent.FLAG_ACTIVITY_LAUNCHED_FROM_HISTORY) != 0) return;
        List<Uri> l = new ArrayList<Uri>();
        if (Intent.ACTION_SEND.equals(i.getAction())) {
            Parcelable p = i.getParcelableExtra(Intent.EXTRA_STREAM);
            if (p instanceof Uri) l.add((Uri) p);
        } else if (Intent.ACTION_SEND_MULTIPLE.equals(i.getAction())) {
            ArrayList<Parcelable> a = i.getParcelableArrayListExtra(Intent.EXTRA_STREAM);
            if (a != null) for (Parcelable p : a) if (p instanceof Uri && l.size() < 2000) l.add((Uri) p);
        }
        if (l.isEmpty()) return;
        wait.clear();
        for (Uri u : l) if (ContentResolver.SCHEME_CONTENT.equals(u.getScheme())) wait.add(u);   // never a path inside this app
    }

    private synchronized List<Uri> pull() { List<Uri> l = new ArrayList<Uri>(wait); wait.clear(); return l; }

    private String name(Uri u, int n) {
        String s = null;
        try {
            Cursor c = getContext().getContentResolver().query(u, new String[]{OpenableColumns.DISPLAY_NAME}, null, null, null);
            if (c != null) { if (c.moveToFirst()) s = c.getString(0); c.close(); }
        } catch (Throwable t) { /* no name */ }
        if (s == null || s.isEmpty()) s = u.getLastPathSegment() == null ? "file" + n : u.getLastPathSegment();
        s = s.substring(s.lastIndexOf('/') + 1);
        if (s.indexOf('.') < 0) {
            String m = String.valueOf(getContext().getContentResolver().getType(u));
            s += m.contains("zip") ? ".zip" : m.startsWith("text/") ? ".txt" : m.startsWith("image/") ? ".jpg" : "";
        }
        return s;
    }

    private static void wipe(File f) {
        File[] k = f.listFiles();
        if (k != null) for (File x : k) wipe(x);
        f.delete();
    }

    @PluginMethod
    public void take(final PluginCall call) {
        final List<Uri> l = pull();
        new Thread(new Runnable() {
            @Override public void run() {
                try {
                    JSArray out = new JSArray();
                    if (!l.isEmpty()) {
                        File dir = new File(getContext().getCacheDir(), "inbox");
                        wipe(dir);
                        dir.mkdirs();
                        long all = 0;
                        int n = 0;
                        byte[] b = new byte[65536];
                        for (Uri u : l) {
                            File f = new File(dir, "f" + (++n));
                            InputStream in = getContext().getContentResolver().openInputStream(u);
                            if (in == null) continue;
                            OutputStream os = new FileOutputStream(f);
                            try {
                                for (int k; (k = in.read(b)) > 0; ) { all += k; if (all > MOST) throw new Exception("too big"); os.write(b, 0, k); }
                            } finally { os.close(); in.close(); }
                            JSObject o = new JSObject();
                            o.put("name", name(u, n));
                            o.put("path", f.getAbsolutePath());
                            out.put(o);
                        }
                    }
                    JSObject r = new JSObject();
                    r.put("files", out);
                    call.resolve(r);
                } catch (Throwable t) { call.reject("inbox: " + t); }
            }
        }).start();
    }
}
