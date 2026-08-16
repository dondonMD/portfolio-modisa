export default function Custom404() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <div className="text-center">
        <h1 className="text-6xl font-bold gradient-text mb-4">404</h1>
        <p className="text-xl text-dark-600 mb-8">Page not found</p>
        <a href="/" className="btn-primary">
          Back to Home
        </a>
      </div>
    </div>
  );
}
