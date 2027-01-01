package pk.smaa.stylebytq;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.job.JobInfo;
import android.app.job.JobParameters;
import android.app.job.JobScheduler;
import android.app.job.JobService;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.os.Build;

import org.json.JSONObject;

import java.io.ByteArrayOutputStream;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;

/** About every 15 minutes, also while the app is closed: is there a new order? */
public class OrderJob extends JobService {
    static final String BOX = "duk.bg", CH = "orders";
    static final int ID = 4101, TALK = 4102;

    static void start(Context c) {
        JobScheduler s = (JobScheduler) c.getSystemService(Context.JOB_SCHEDULER_SERVICE);
        for (JobInfo i : s.getAllPendingJobs()) if (i.getId() == ID) return;
        s.schedule(new JobInfo.Builder(ID, new ComponentName(c, OrderJob.class)).setRequiredNetworkType(JobInfo.NETWORK_TYPE_ANY).setPeriodic(15 * 60 * 1000L).setPersisted(true).build());
    }
    static void stop(Context c) { ((JobScheduler) c.getSystemService(Context.JOB_SCHEDULER_SERVICE)).cancel(ID); clear(c); }
    static void clear(Context c) { ((NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE)).cancel(ID); ((NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE)).cancel(TALK); }

    @Override
    public boolean onStartJob(final JobParameters p) {
        new Thread(new Runnable() {
            @Override public void run() {
                boolean again = false;
                try { look(); } catch (Throwable t) { again = true; }
                jobFinished(p, again);
            }
        }).start();
        return true;
    }
    @Override
    public boolean onStopJob(JobParameters p) { return true; }

    private void look() throws Exception {
        SharedPreferences b = getSharedPreferences(BOX, MODE_PRIVATE);
        String t = b.getString("token", ""), u = b.getString("url", "");
        if (t.isEmpty() || !u.startsWith("https://")) return;
        HttpURLConnection c = (HttpURLConnection) new URL(u).openConnection();
        c.setConnectTimeout(15000); c.setReadTimeout(40000); c.setInstanceFollowRedirects(false); c.setRequestMethod("POST"); c.setDoOutput(true); c.setRequestProperty("Content-Type", "text/plain;charset=utf-8");
        c.getOutputStream().write(new JSONObject().put("a", "fresh").put("t", t).toString().getBytes("UTF-8"));
        int code = c.getResponseCode();
        if (code == 302 || code == 303) {   // Google gives the answer at a second address
            String to = c.getHeaderField("Location"); c.disconnect();
            if (to == null || !to.startsWith("https://script.googleusercontent.com/")) throw new Exception("redirect");
            c = (HttpURLConnection) new URL(to).openConnection(); c.setConnectTimeout(15000); c.setReadTimeout(40000); code = c.getResponseCode();
        }
        if (code != 200) throw new Exception("http " + code);
        ByteArrayOutputStream o = new ByteArrayOutputStream(); InputStream in = c.getInputStream(); byte[] k = new byte[8192];
        for (int n; (n = in.read(k)) > 0 && o.size() < 100000; ) o.write(k, 0, n);
        in.close(); c.disconnect();
        JSONObject r = new JSONObject(o.toString("UTF-8"));
        if (r.optInt("ok") != 1) { if (r.optInt("auth") == 1) stop(this); return; }
        int n = r.optInt("n"), last = r.optInt("last"), seen = b.getInt("seen", -1);
        if (seen >= 0 && last > seen && n > 0) tell(ID, "🔔 نیا آرڈر آیا", n == 1 ? "ایک آرڈر آپ کا انتظار کر رہا ہے" : n + " آرڈر آپ کا انتظار کر رہے ہیں");
        int cn = r.optInt("cn"); long cl = r.optLong("cl"), heard = b.getLong("chat", 0L);
        if (cl > heard && cn > 0) { tell(TALK, "💬 گاہک کا پیغام آیا", cn == 1 ? "ایک گاہک نے لکھا ہے" : cn + " گاہکوں نے لکھا ہے"); b.edit().putLong("chat", cl).apply(); }
        if (last != seen) b.edit().putInt("seen", last).apply();
    }

    private void tell(int id, String head, String line) {
        NotificationManager m = (NotificationManager) getSystemService(NOTIFICATION_SERVICE);
        Notification.Builder x;
        if (Build.VERSION.SDK_INT >= 26) { m.createNotificationChannel(new NotificationChannel(CH, "نئے آرڈر", NotificationManager.IMPORTANCE_HIGH)); x = new Notification.Builder(this, CH); }
        else x = new Notification.Builder(this).setPriority(Notification.PRIORITY_HIGH).setDefaults(Notification.DEFAULT_ALL);
        PendingIntent go = PendingIntent.getActivity(this, id, new Intent(this, MainActivity.class).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_SINGLE_TOP), PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
        m.notify(id, x.setSmallIcon(android.R.drawable.ic_menu_agenda).setContentTitle(head).setContentText(line).setAutoCancel(true).setContentIntent(go).build());
    }
}
