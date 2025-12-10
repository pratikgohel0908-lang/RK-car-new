import React from 'react';
import Head from 'next/head';
import type { GetServerSideProps, GetServerSidePropsContext } from 'next';
import AdminLayout from '../../components/admin/AdminLayout';

export type Booking = {
  _id: string;
  [key: string]: any;
};

type AdminBookingsProps = {
  bookings: Booking[];
};

const cellStyle: React.CSSProperties = {
  borderBottom: '1px solid #eee',
  padding: '8px',
  verticalAlign: 'top',
  fontSize: 14,
};

const headerCellStyle: React.CSSProperties = {
  textAlign: 'left',
  borderBottom: '1px solid #ddd',
  padding: '8px',
};

const AdminBookingsPage: React.FC<AdminBookingsProps> = ({ bookings }) => {
  const columnKeys = bookings.length > 0 ? Object.keys(bookings[0]) : [];

  async function handleStatusUpdate(id: string, status: 'accepted' | 'rejected') {
    try {
      const res = await fetch('/api/cars/booking', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, status })
      });
      const json = await res.json();
      if (!res.ok || !json?.success) throw new Error(json?.error || 'Failed to update');
      window.location.reload();
    } catch (e) {
      alert((e as Error).message || 'Failed to update');
    }
  }

  return (
    <AdminLayout>
      <div style={{ padding: 24 }}>
        <Head>
          <title>Admin - Bookings</title>
        </Head>

        <h1 style={{ marginBottom: 16 }}>Bookings</h1>

      {bookings.length === 0 ? (
        <p>No bookings found.</p>
      ) : (
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr>
                {columnKeys.map((key) => (
                  <th key={key} style={headerCellStyle}>{key}</th>
                ))}
                <th style={headerCellStyle}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((booking) => (
                <tr key={String(booking._id)}>
                  {columnKeys.map((key) => (
                    <td key={key} style={cellStyle}>
                      {renderValue(booking[key])}
                    </td>
                  ))}
                  <td style={cellStyle}>
                    <div style={{ display: 'flex', gap: 8 }}>
                      <button
                        onClick={() => handleStatusUpdate(String(booking._id), 'accepted')}
                        style={{ padding: '6px 10px', background: '#0a7a3e', color: '#fff', border: 'none', borderRadius: 4, cursor: 'pointer' }}
                      >
                        Accept
                      </button>
                      <button
                        onClick={() => handleStatusUpdate(String(booking._id), 'rejected')}
                        style={{ padding: '6px 10px', background: '#b00020', color: '#fff', border: 'none', borderRadius: 4, cursor: 'pointer' }}
                      >
                        Reject
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      </div>
    </AdminLayout>
  );
};

function renderValue(value: unknown): string {
  if (value === null || value === undefined) return '';
  if (typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean') {
    return String(value);
  }
  try {
    return JSON.stringify(value);
  } catch {
    return String(value);
  }
}

export const getServerSideProps: GetServerSideProps<AdminBookingsProps> = async (
  ctx: GetServerSidePropsContext
) => {
  try {
    const { req } = ctx;
    const protocol = (req.headers['x-forwarded-proto'] as string) || 'http';
    const host = req.headers['x-forwarded-host'] || req.headers.host;
    const baseUrl = `${protocol}://${host}`;

    const res = await fetch(`${baseUrl}/api/cars/booking`);
    if (!res.ok) throw new Error('Failed to fetch bookings');
    const json = await res.json();

    return { props: { bookings: Array.isArray(json?.data) ? json.data : [] } };
  } catch (e) {
    return { props: { bookings: [] } };
  }
};

export default AdminBookingsPage;
