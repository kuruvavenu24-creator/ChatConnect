import { useMemo, useState } from 'react';
import { CheckCircle2, HelpCircle, LifeBuoy, MessageSquareHeart, Send } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Badge, Button, EmptyState, Input, SearchBar } from '../../components/common';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { INITIAL_FAQ } from '../../data/mockData';

export function HelpPage() {
  const { user, isAuthenticated } = useAuth();
  const { addToast } = useToast();

  const [faqQuery, setFaqQuery] = useState('');
  const [faqCategory, setFaqCategory] = useState('All');

  const [supportForm, setSupportForm] = useState({
    topic: 'Messaging Workflow',
    email: user?.email || '',
    subject: '',
    description: '',
  });
  const [ticketReceipt, setTicketReceipt] = useState('');

  const [feedbackForm, setFeedbackForm] = useState({
    rating: '5 - Excellent',
    comments: '',
  });
  const [feedbackSent, setFeedbackSent] = useState(false);

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(INITIAL_FAQ.map((item) => item.category)))],
    []
  );

  const filteredFaq = useMemo(() => {
    const q = faqQuery.trim().toLowerCase();
    return INITIAL_FAQ.filter((item) => {
      if (faqCategory !== 'All' && item.category !== faqCategory) return false;
      if (!q) return true;
      return (
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      );
    });
  }, [faqCategory, faqQuery]);

  const handleSupportSubmit = (event) => {
    event.preventDefault();
    if (!supportForm.subject.trim() || !supportForm.description.trim()) {
      addToast({
        title: 'Missing Details',
        message: 'Please fill in both subject and description.',
        type: 'warning',
      });
      return;
    }
    const id = `CC-DEMO-${Math.floor(10000 + Math.random() * 89999)}`;
    setTicketReceipt(id);
    setSupportForm((prev) => ({ ...prev, subject: '', description: '' }));
    addToast({
      title: 'Support Request Logged (Demo)',
      message: `Frontend confirmation reference ${id} created locally.`,
      type: 'success',
    });
  };

  const handleFeedbackSubmit = (event) => {
    event.preventDefault();
    if (!feedbackForm.comments.trim()) return;
    setFeedbackSent(true);
    setFeedbackForm({ rating: '5 - Excellent', comments: '' });
    addToast({
      title: 'Feedback Recorded',
      message: 'Thank you for testing the ChatConnect frontend!',
      type: 'success',
    });
  };

  return (
    <>
      <section className="page-intro" aria-labelledby="help-heading">
        <div className="flex-between">
          <div>
            <h1 id="help-heading">Help &amp; Support Center</h1>
            <p className="text-muted">
              Search frequently asked questions, review frontend simulation boundaries, or test support submissions.
            </p>
          </div>
          <Link to={isAuthenticated ? '/dashboard' : '/'} className="btn-secondary">
            {isAuthenticated ? 'Back to Dashboard' : 'Back to Homepage'}
          </Link>
        </div>
      </section>

      <section className="help-section" aria-labelledby="faq-heading">
        <h2 id="faq-heading">
          <HelpCircle size={18} aria-hidden="true" /> Searchable FAQ
        </h2>

        <div className="flex-between" style={{ marginBottom: '1rem' }}>
          <div className="filter-tabs" role="tablist" aria-label="FAQ Categories">
            {categories.map((cat) => (
              <Button
                key={cat}
                variant="secondary"
                className={`filter-tab ${faqCategory === cat ? 'filter-tab-active' : ''}`.trim()}
                onClick={() => setFaqCategory(cat)}
              >
                {cat}
              </Button>
            ))}
          </div>

          <SearchBar
            id="faq-search-input"
            value={faqQuery}
            onChange={setFaqQuery}
            placeholder="Search FAQ topics…"
            label="Search frequently asked questions"
          />
        </div>

        {filteredFaq.length === 0 ? (
          <EmptyState
            icon={HelpCircle}
            title="No Matching FAQ Entries"
            description="Try clearing your filter or ask a question using the simulated support form below."
            action={
              <Button
                variant="secondary"
                onClick={() => {
                  setFaqQuery('');
                  setFaqCategory('All');
                }}
              >
                Show All FAQ
              </Button>
            }
          />
        ) : (
          filteredFaq.map((item) => (
            <details key={item.id}>
              <summary>
                <span>{item.question}</span>
                <Badge tone="neutral">{item.category}</Badge>
              </summary>
              <p>{item.answer}</p>
            </details>
          ))
        )}
      </section>

      <section aria-labelledby="support-form-heading">
        <h2 id="support-form-heading">
          <LifeBuoy size={18} aria-hidden="true" /> Contact Support (Frontend Demo)
        </h2>

        {ticketReceipt ? (
          <div className="instructions-box">
            <p className="flex-row">
              <CheckCircle2 size={18} color="var(--success-bright)" aria-hidden="true" />
              <strong>
                Simulated Support Confirmation: <code>{ticketReceipt}</code>
              </strong>
            </p>
            <p className="text-muted">
              This is a client-side confirmation UI only — no external email or helpdesk ticket is transmitted.
            </p>
            <Button variant="secondary" onClick={() => setTicketReceipt('')}>
              Submit Another Inquiry
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSupportSubmit}>
            <Input
              id="support-topic"
              as="select"
              label="Support Topic"
              value={supportForm.topic}
              onChange={(event) =>
                setSupportForm((prev) => ({ ...prev, topic: event.target.value }))
              }
            >
              <option value="Messaging Workflow">Messaging &amp; Group Channels</option>
              <option value="Account Simulation">Account &amp; Login Simulation</option>
              <option value="Appearance & UI">Midnight Frost Theme &amp; Layout</option>
              <option value="Bug Report">Report UI Issue</option>
            </Input>

            <Input
              id="support-email"
              type="email"
              label="Contact Email"
              value={supportForm.email}
              onChange={(event) =>
                setSupportForm((prev) => ({ ...prev, email: event.target.value }))
              }
              placeholder="you@example.com"
              required
            />

            <Input
              id="support-subject"
              label="Subject"
              value={supportForm.subject}
              onChange={(event) =>
                setSupportForm((prev) => ({ ...prev, subject: event.target.value }))
              }
              placeholder="Brief summary of your question"
              required
            />

            <Input
              id="support-description"
              as="textarea"
              label="Description"
              value={supportForm.description}
              onChange={(event) =>
                setSupportForm((prev) => ({ ...prev, description: event.target.value }))
              }
              placeholder="Describe the workflow or question in detail…"
              required
            />

            <div className="form-actions">
              <Button type="submit" variant="primary">
                <Send size={15} aria-hidden="true" /> Log Simulated Request
              </Button>
            </div>
          </form>
        )}
      </section>

      <section aria-labelledby="feedback-heading">
        <h2 id="feedback-heading">
          <MessageSquareHeart size={18} aria-hidden="true" /> Share Product Feedback
        </h2>

        {feedbackSent && (
          <div className="instructions-box" style={{ marginBottom: '1rem' }}>
            <p>
              <strong>Feedback saved locally!</strong> Thanks for evaluating the ChatConnect experience.
            </p>
          </div>
        )}

        <form onSubmit={handleFeedbackSubmit}>
          <Input
            id="feedback-rating"
            as="select"
            label="Overall Experience Rating"
            value={feedbackForm.rating}
            onChange={(event) =>
              setFeedbackForm((prev) => ({ ...prev, rating: event.target.value }))
            }
          >
            <option value="5 - Excellent">5 &mdash; Excellent UI &amp; Interactivity</option>
            <option value="4 - Strong">4 &mdash; Solid &amp; Responsive</option>
            <option value="3 - Needs Polish">3 &mdash; Room for Polish</option>
          </Input>

          <Input
            id="feedback-comments"
            as="textarea"
            label="Comments & Suggestions"
            value={feedbackForm.comments}
            onChange={(event) =>
              setFeedbackForm((prev) => ({ ...prev, comments: event.target.value }))
            }
            placeholder="Share thoughts on keyboard shortcuts, layout, or chat features…"
            required
          />

          <Button type="submit" variant="secondary">
            Submit Feedback
          </Button>
        </form>
      </section>

      <section aria-labelledby="app-info-heading">
        <h2 id="app-info-heading">Application Information</h2>
        <dl>
          <dt>Application</dt>
          <dd>ChatConnect &mdash; Real-Time Chat Frontend (Midnight Frost Edition)</dd>
          <dt>Frontend Stack</dt>
          <dd>React 19, Vite 6, React Router 7, Context API, Lucide React Icons, Modular CSS3</dd>
          <dt>Persistence Model</dt>
          <dd>Client-side `localStorage` &amp; `sessionStorage` simulation (no backend API connected in this phase)</dd>
        </dl>
      </section>
    </>
  );
}

export default HelpPage;
