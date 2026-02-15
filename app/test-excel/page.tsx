'use client';
import { useEffect, useState } from 'react';

export default function TestExcel() {
  const [data, setData] = useState<any[]>([]);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('/data/api/education')
      .then(res => res.json())
      .then(setData)
      .catch(err => setError(err.message));
  }, []);

  if (error) return <div>Error: {error}</div>;
  
  return (
    <div className="p-8">
      <h1 className="text-2xl mb-4">Excel Data Test</h1>
      <p>Total Records: {data.length}</p>
      <pre className="mt-4 bg-gray-100 p-4 overflow-auto">
        {JSON.stringify(data.slice(0, 3), null, 2)}
      </pre>
    </div>
  );
}
