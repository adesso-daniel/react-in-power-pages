import { useState } from 'react'
import { get } from './services/requestsService'
import { usePages } from './services/PagesContext'
import './App.css'
import type { IApiResponse } from './dto/apiResponse';
import type { pos_Request } from './dto/request';

function App() {
  const { pages, ready } = usePages();
  const [count, setCount] = useState(0)
  const [requests, setRequests] = useState<IApiResponse<pos_Request> | null>(null);
  const [loading, setLoading] = useState(false);
  const [fetchError, setFetchError] = useState<string | null>(null);

  const loadRequests = async () => {
    setLoading(true);
    setFetchError(null);
    try {
      const result = await get<pos_Request>(pages, 'pos_requests', '%24select=pos_title,pos_description');
      setRequests(result);
    } catch (e) {
      setFetchError(e instanceof Error ? e.message : String(e));
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <section id="center">
        <div>
          <h1>Get started</h1>
          <p>
            Edit <code>src/App.tsx</code> and save to test <code>HMR</code>
          </p>
        </div>

        <div style={{ marginBottom: '1rem' }}>
          {!ready && <span>Pages not ready...</span>}
        </div>

        <button
          type="button"
          className="counter"
          onClick={() => setCount((count) => count + 1)}
        >
          Count is {count}
        </button>

        <button
          type="button"
          className="btn"
          onClick={loadRequests}
          disabled={!ready || loading}
        >
          {loading ? 'Loading...' : 'Load requests'}
        </button>

        {fetchError && <div style={{ color: 'red' }}>{fetchError}</div>}
        {requests && <>
          <div>Number of requests: {requests.value.length}</div>
          <ul>
            {requests.value.map((val, i) => <li key={i}>{val.pos_title} - {val.pos_description}</li>)}
          </ul>
        </>}
      </section>
    </>
  )
}

export default App
