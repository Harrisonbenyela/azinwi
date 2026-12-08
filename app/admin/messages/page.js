import { listMessages } from '@/lib/data';
import MessageActions from '@/components/MessageActions';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Messages' };

export default async function Messages() {
  const msgs = await listMessages();
  return (
    <>
      <h1>Messages</h1>
      {msgs.length === 0 ? <p className="note">No messages yet. Messages sent from the contact form appear here.</p> : msgs.map((m) => (
        <div key={m.id} className={`card msg ${m.is_read ? '' : 'unread'}`}>
          <div className="msg-head">
            <div><strong>{m.name}</strong>{!m.is_read && <span className="badge">New</span>}<br /><small>{m.received}</small></div>
            <MessageActions id={m.id} isRead={m.is_read} />
          </div>
          {m.subject && <p><strong>{m.subject}</strong></p>}
          <p className="body">{m.body}</p>
          <p><small>{m.email && <a href={`mailto:${m.email}`}>{m.email}</a>}{m.email && m.phone ? ' · ' : ''}{m.phone}</small></p>
        </div>
      ))}
    </>
  );
}
