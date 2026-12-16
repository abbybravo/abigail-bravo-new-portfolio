
import { useState } from 'react';
import { ArrowLeft, ArrowUpRight, LockKeyhole, Eye, EyeOff } from 'lucide-react';
import './resume.css';

const EMAIL = 'abbybravo34@gmail.com';
const LINKEDIN = 'https://www.linkedin.com/in/abigailbravo';

export default function Resume() {
  const [password, setPassword] = useState('');
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

async function handleSubmit(event) {
  event.preventDefault();

  if (!password.trim()) {
    setStatus('Please enter the access password.');
    return;
  }

  const resumeWindow = window.open('about:blank', '_blank');

  if (!resumeWindow) {
    setStatus('Please allow pop-ups to open your résumé.');
    return;
  }

  setLoading(true);
  setStatus('');

  try {
    const response = await fetch('/api/resume/unlock', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password }),
    });

    if (!response.ok) {
      const data = await response.json();
      throw new Error(data.message || 'Unable to unlock résumé.');
    }

    const pdfBlob = await response.blob();
    const pdfUrl = URL.createObjectURL(pdfBlob);

    resumeWindow.location.href = pdfUrl;
  } catch (error) {
    resumeWindow.close();

    setStatus(
      error.message === 'Failed to fetch'
        ? 'Secure access is unavailable. Please request the résumé by email.'
        : error.message
    );
  } finally {
    setLoading(false);
  }
}


  return (
    <main className="resume-page">
      <nav className="resume-nav">
        <a href="/" className="resume-back">
          <ArrowLeft size={15} />
          <span>BACK TO PORTFOLIO</span>
        </a>
        <span className="resume-mark">AB.</span>
      </nav>

      <section className="resume-content">
        <p className="resume-eyebrow">
          <span className="resume-eyebrow-line" />
          PRIVATE DOCUMENT · ABIGAIL BRAVO
        </p>

        <h1>
          A closer look.
          <br />
          <span>At my experience.</span>
        </h1>

        <p className="resume-description">
          Thanks for your interest in my work. My résumé is shared privately
          with recruiters, hiring teams, and professionals interested in
          connecting.
        </p>

        <div className="resume-access">
          <div className="resume-access-heading">
            <div className="resume-lock">
              <LockKeyhole size={18} strokeWidth={1.5} />
            </div>
            <div>
              <h2>Have the access password?</h2>
              <p>Enter it below to view my résumé.</p>
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            <label htmlFor="resume-password">ACCESS PASSWORD</label>
            <div className="resume-input-row">
            <div className="resume-password-field">
                <input
                id="resume-password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Enter password"
                autoComplete="off"
                />

                <button
                type="button"
                className="resume-visibility-toggle"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                aria-pressed={showPassword}
                >
                {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
            </div>

            <button type="submit" disabled={loading}>
                {loading ? 'CHECKING...' : 'UNLOCK'}
                <ArrowUpRight size={15} />
            </button>
            </div>


            {status && <p className="resume-status" role="alert">{status}</p>}
          </form>
        </div>

        <div className="resume-divider">
          <span>DON'T HAVE ACCESS?</span>
        </div>

        <div className="resume-contact">
          <h2>Let's connect.</h2>
          <p>
            If you're interested in my experience or would like to discuss
            an opportunity, I'd be happy to share my résumé directly.
          </p>

          <div className="resume-contact-links">
            <a href={`mailto:${EMAIL}?subject=${encodeURIComponent('Request for Abigail Bravo’s Résumé')}`}>
              REQUEST VIA EMAIL <ArrowUpRight size={14} />
            </a>
            <a href={LINKEDIN} target="_blank" rel="noreferrer">
              CONNECT ON LINKEDIN <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
      </section>

      <footer className="resume-footer">
        <span>ABIGAIL BRAVO</span>
        <span>HOUSTON, TEXAS · {new Date().getFullYear()}</span>
      </footer>
    </main>
  );
}
