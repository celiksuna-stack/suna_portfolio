import { useState, type RefObject } from 'react';
import { ArrowUpRight, Check, Copy, Linkedin, Mail, Phone, X } from 'lucide-react';
import { contact, inLanguage, topics, type Lang, type Topic, type SectionProps } from '@/lib/portfolio';
import { Spot } from './skills';

export function Contact({ lang, write }: SectionProps) {
  const t = inLanguage(lang);
  return (
    <section className="contact section" id="contact" aria-labelledby="contact-title">
      <div className="wrap contact-layout">
        <div>
          <p className="kicker">{t('İletişim', 'Contact')}</p>
          <h2 id="contact-title">{t('Bir kahveyle başlayalım.', 'Let’s start with coffee.')}</h2>
          <p>
            {t(
              'İster ilk kez yurt dışına satış yapıyor olun ister yıllardır ithalatla uğraşın, nerede desteğe ihtiyaç duyduğunuzu dinlemek isterim.',
              'Whether you’re selling abroad for the first time or have been importing for years, I’d love to hear where you could use a hand.',
            )}
          </p>
          <button className="button" type="button" onClick={() => write('general')}>
            {t('Bana yazın', 'Write to me')} <ArrowUpRight size={19} />
          </button>
        </div>
        <Spot name="coffee" />
        <address>
          <div className="address-name">
            Suna Çelik <span>İzmir, Türkiye</span>
          </div>
          {contact.email && (
            <a href={'mailto:' + contact.email}>
              <Mail size={20} />
              {contact.email}
            </a>
          )}
          {contact.tel && (
            <a href={'tel:' + contact.tel.replaceAll(' ', '')}>
              <Phone size={20} />
              {contact.tel}
            </a>
          )}
          <a href={contact.linkedin} target="_blank" rel="noopener noreferrer">
            <Linkedin size={20} />
            {t('LinkedIn profili', 'LinkedIn profile')} <ArrowUpRight size={15} />
          </a>
        </address>
      </div>
    </section>
  );
}

type LetterProps = {
  dialog: RefObject<HTMLDialogElement>;
  lang: Lang;
  topic: Topic;
  setTopic: (t: Topic) => void;
};

export function Letter({ dialog, lang, topic, setTopic }: LetterProps) {
  const t = inLanguage(lang);
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState<'yes' | 'manual' | null>(null);
  const subject = topics[topic][lang];
  const startingPoint =
    topic === 'references'
      ? t(
          'Çalışmalarınız hakkında bir referans rica edebilir miyim?',
          'Could you share a professional reference for your work?',
        )
      : t(
          subject + ' konusunda sizinle görüşmek isterim.',
          'I’d like to talk to you about ' + subject.toLowerCase() + '.',
        );
  const emailBody = t('Merhaba Suna Hanım,', 'Dear Ms Çelik,') + '\n\n' + (message.trim() || startingPoint);
  const href =
    'mailto:' +
    contact.email +
    '?subject=' +
    encodeURIComponent(subject) +
    '&body=' +
    encodeURIComponent(emailBody);
  const draft = contact.email ? [contact.email, subject, '', emailBody].join('\n') : emailBody;
  async function copy() {
    try {
      await navigator.clipboard.writeText(draft);
      setCopied('yes');
    } catch {
      setCopied('manual');
    }
  }
  return (
    <dialog
      className="letter"
      ref={dialog}
      aria-labelledby="write-title"
      onClose={() => setCopied(null)}
      onClick={(e) => {
        if (e.target === e.currentTarget) dialog.current?.close();
      }}
    >
      <div className="letter-paper">
        <button
          className="round close"
          type="button"
          aria-label={t('Kapat', 'Close')}
          onClick={() => dialog.current?.close()}
        >
          <X size={18} />
        </button>
        <h2 id="write-title">{t('Suna’ya yazın', 'Write to Suna')}</h2>
        {contact.email && <p>{contact.email}</p>}
        <label>
          {t('Konu', 'Subject')}
          <select
            value={topic}
            onChange={(e) => {
              setTopic(e.target.value as Topic);
              setCopied(null);
            }}
          >
            {(Object.keys(topics) as Topic[]).map((key) => (
              <option key={key} value={key}>
                {topics[key][lang]}
              </option>
            ))}
          </select>
        </label>
        <label>
          {t('Mesajınız', 'Message')}
          <textarea
            rows={4}
            maxLength={600}
            placeholder={startingPoint}
            value={message}
            onChange={(e) => {
              setMessage(e.target.value);
              setCopied(null);
            }}
          />
        </label>
        <p className="hint">
          {contact.email
            ? t(
                'Taslak e-posta uygulamanızda açılır. Son hâlini kontrol edip oradan gönderebilirsiniz.',
                'Your draft opens in your email app. Review and send it there.',
              )
            : t(
                'Taslağı kopyalayıp LinkedIn üzerinden bana yazabilirsiniz. Mesajınızı yalnızca siz gönderirsiniz.',
                'Copy your draft and paste it into a LinkedIn message. You choose when to send it.',
              )}
        </p>
        <div className="actions">
          {contact.email && (
            <a href={href} className="button">
              {t('E-postayı aç', 'Open email')} <ArrowUpRight size={17} />
            </a>
          )}
          <button type="button" className={contact.email ? 'link' : 'button'} onClick={copy}>
            {copied === 'yes' ? <Check size={16} /> : <Copy size={16} />}
            <span aria-live="polite">
              {copied === 'yes' ? t('Kopyalandı', 'Copied') : t('Taslağı kopyala', 'Copy draft')}
            </span>
          </button>
          {!contact.email && (
            <a href={contact.linkedin} className="link" target="_blank" rel="noopener noreferrer">
              {t('LinkedIn’i aç', 'Open LinkedIn')} <ArrowUpRight size={17} />
            </a>
          )}
        </div>
        {copied === 'manual' && (
          <label>
            {t('Kopyalamak için metni seçin', 'Select the text to copy it')}
            <textarea rows={4} readOnly value={draft} onFocus={(e) => e.currentTarget.select()} />
          </label>
        )}
      </div>
    </dialog>
  );
}
