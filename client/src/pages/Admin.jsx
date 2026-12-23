import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Trash2, RefreshCw, Lock } from 'lucide-react';

export default function Admin() {
  const [adminKey, setAdminKey] = useState(
    () => sessionStorage.getItem('malik_admin_key') || ''
  );
  const [authenticated, setAuthenticated] = useState(false);
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchInquiries = async (keyToUse = adminKey) => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/inquiries', {
        headers: { 'x-admin-key': keyToUse },
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Authentication failed');
      }
      sessionStorage.setItem('malik_admin_key', keyToUse);
      setAuthenticated(true);
      setInquiries(data.data || []);
    } catch (err) {
      setError(err.message);
      setAuthenticated(false);
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = (e) => {
    e.preventDefault();
    fetchInquiries(adminKey);
  };

  const updateStatus = async (id, status) => {
    try {
      const res = await fetch(`/api/inquiries/${id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-key': adminKey,
        },
        body: JSON.stringify({ status }),
      });
      if (res.ok) {
        setInquiries((prev) =>
          prev.map((item) => (item._id === id ? { ...item, status } : item))
        );
      }
    } catch (err) {
      console.error(err);
    }
  };

  const deleteInquiry = async (id) => {
    if (!window.confirm('Delete this inquiry?')) return;
    try {
      const res = await fetch(`/api/inquiries/${id}`, {
        method: 'DELETE',
        headers: { 'x-admin-key': adminKey },
      });
      if (res.ok) {
        setInquiries((prev) => prev.filter((item) => item._id !== id));
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 p-4 sm:p-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-6 flex items-center justify-between">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:underline"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Website
          </Link>
          {authenticated && (
            <button
              onClick={() => fetchInquiries()}
              className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-xs hover:bg-slate-50"
            >
              <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
              Refresh
            </button>
          )}
        </div>

        {!authenticated ? (
          <div className="mx-auto mt-16 max-w-md rounded-2xl bg-white p-8 shadow-md">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
              <Lock className="h-6 w-6" />
            </div>
            <h1 className="mt-4 text-2xl font-extrabold text-slate-900">
              Admin Dashboard
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Enter your admin key to view customer service requests.
            </p>

            {error && (
              <div className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
                {error}
              </div>
            )}

            <form onSubmit={handleLogin} className="mt-5 space-y-4">
              <input
                type="password"
                required
                value={adminKey}
                onChange={(e) => setAdminKey(e.target.value)}
                placeholder="Enter ADMIN_KEY"
                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-blue-600"
              />
              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-xl bg-blue-700 py-3 text-sm font-bold text-white hover:bg-blue-800 disabled:opacity-60"
              >
                {loading ? 'Checking...' : 'Sign In'}
              </button>
            </form>
          </div>
        ) : (
          <div className="rounded-2xl bg-white p-6 shadow-md">
            <h1 className="text-2xl font-extrabold text-slate-900">
              Customer Inquiries ({inquiries.length})
            </h1>
            <div className="mt-6 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-slate-200 text-xs text-slate-500 uppercase">
                  <tr>
                    <th className="py-3 pr-4">Customer</th>
                    <th className="py-3 pr-4">Service</th>
                    <th className="py-3 pr-4">Vehicle</th>
                    <th className="py-3 pr-4">Message</th>
                    <th className="py-3 pr-4">Status</th>
                    <th className="py-3">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {inquiries.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="py-8 text-center text-slate-500">
                        No inquiries yet.
                      </td>
                    </tr>
                  ) : (
                    inquiries.map((item) => (
                      <tr key={item._id}>
                        <td className="py-3.5 pr-4">
                          <div className="font-bold text-slate-900">{item.name}</div>
                          <div className="text-xs text-slate-500">{item.phone}</div>
                        </td>
                        <td className="py-3.5 pr-4 font-semibold text-blue-700">
                          {item.service}
                        </td>
                        <td className="py-3.5 pr-4 text-slate-600">
                          {item.vehicleType} {item.vehicleNumber ? `• ${item.vehicleNumber}` : ''}
                        </td>
                        <td className="max-w-xs py-3.5 pr-4 text-slate-600">
                          {item.message || '—'}
                        </td>
                        <td className="py-3.5 pr-4">
                          <select
                            value={item.status}
                            onChange={(e) => updateStatus(item._id, e.target.value)}
                            className="rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-semibold"
                          >
                            <option value="Pending">Pending</option>
                            <option value="In Progress">In Progress</option>
                            <option value="Completed">Completed</option>
                          </select>
                        </td>
                        <td className="py-3.5">
                          <button
                            onClick={() => deleteInquiry(item._id)}
                            className="rounded-lg p-2 text-red-600 hover:bg-red-50"
                            title="Delete"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
