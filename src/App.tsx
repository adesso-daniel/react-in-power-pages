import { useState } from 'react'
import { get } from './services/requestsService'
import './App.css'
import type { IApiResponse } from './dto/apiResponse';
import type { pos_Request } from './dto/request';

function App() {
  const [count, setCount] = useState(0)
  const [requests, setRequests] = useState<IApiResponse<pos_Request>>({ value: [] });

  return (
    <>
      <section id="center">
        <div>
          <h1>Get started</h1>
          <p>
            Edit <code>src/App.tsx</code> and save to test <code>HMR</code>
          </p>
        </div>
        <button
          type="button"
          className="counter"
          onClick={() => setCount((count) => count + 1)}
        >
          Count is {count}
        </button>
        <button type="button" className="btn" onClick={async () => {
          const result = await get();
          setRequests(result);
        }}>Load requests</button>
        <div>Number of requests: {requests.value.length}</div>
        <ul>
          {requests.value.map((val, i) => <li key={i}>{val.pos_title}</li>)}
        </ul>
      </section>

    </>
  )
}

export default App
