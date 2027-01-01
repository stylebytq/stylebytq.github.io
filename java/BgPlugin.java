package pk.smaa.stylebytq;

import android.Manifest;
import android.content.Context;
import android.content.SharedPreferences;
import android.os.Build;

import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

/** Tells the background check where to ask and what the owner has already seen. */
@CapacitorPlugin(name = "Bg")
public class BgPlugin extends Plugin {
    private SharedPreferences box() { return getContext().getSharedPreferences(OrderJob.BOX, Context.MODE_PRIVATE); }

    @PluginMethod
    public void set(PluginCall call) {
        String t = call.getString("token", ""), u = call.getString("url", "");
        SharedPreferences.Editor e = box().edit().putString("url", u);
        if (!t.equals(box().getString("token", ""))) e.putInt("seen", -1);
        e.putString("token", t).apply();
        if (t.isEmpty() || !u.startsWith("https://")) OrderJob.stop(getContext()); else OrderJob.start(getContext());
        call.resolve();
    }

    @PluginMethod
    public void seen(PluginCall call) {
        box().edit().putInt("seen", call.getInt("no", 0)).putLong("chat", Math.max(box().getLong("chat", 0L), call.getData().optLong("chat", 0L))).apply();
        OrderJob.clear(getContext());
        call.resolve();
    }

    @PluginMethod
    public void ask(PluginCall call) {
        if (Build.VERSION.SDK_INT >= 33 && getActivity() != null) getActivity().requestPermissions(new String[]{Manifest.permission.POST_NOTIFICATIONS}, 71);
        call.resolve();
    }
}
