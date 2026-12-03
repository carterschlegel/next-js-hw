export default function GitHubPage() {
  const githubRepoUrl = 'https://github.com/carterschlegel/next-js-hw';

  return (
    <main style={{ padding: '2rem', fontFamily: 'sans-serif', maxWidth: '800px', margin: '0 auto' }}>
      <h1>GitHub Repository & Final Project Proposal</h1>
      <p style={{ marginBottom: '1.5rem', color: '#555', fontSize: '1.1rem' }}>
        Source code and project files for this Next.js homework assignment.
      </p>

      {/* Final Project Topic Paragraph */}
      <div style={{
        border: '1px solid #e5e7eb',
        borderRadius: '8px',
        padding: '2rem',
        backgroundColor: '#f9fafb',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
        marginBottom: '2rem'
      }}>
        <h3 style={{ marginBottom: '1rem', fontSize: '1.25rem' }}>Final Project Topic Proposal</h3>
        <p style={{ lineHeight: '1.6', color: '#374151' }}>
          For my final project, I am interested in building a personal job application tracker that uses SQlite to track the 
          stage history of each application. We'll use Next.js for the frontend and the Github REST API to pull users repositories to cross check
          what skills we have that apply to a job posting. This will also feature user accounts.
        </p>
      </div>

      {/* Repository Link Section */}
      <div style={{
        border: '1px solid #e5e7eb',
        borderRadius: '8px',
        padding: '2rem',
        backgroundColor: '#f9fafb',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
      }}>
        <h3 style={{ marginBottom: '1rem', fontSize: '1.25rem' }}>Project Repository</h3>
        <p style={{ marginBottom: '1.5rem', color: '#4b5563' }}>
          You can view the full codebase and commit history on GitHub:
        </p>
        <a 
          href={githubRepoUrl} 
          target="_blank" 
          rel="noopener noreferrer"
          style={{
            display: 'inline-block',
            backgroundColor: '#2563eb',
            color: 'white',
            padding: '0.75rem 1.5rem',
            borderRadius: '6px',
            textDecoration: 'none',
            fontWeight: 'bold',
            fontSize: '1rem'
          }}
        >
          View Repository on GitHub &rarr;
        </a>
      </div>
    </main>
  );
}