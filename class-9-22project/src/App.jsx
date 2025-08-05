// App.jsx
import React from 'react';

import './App.css';
import { RecoilRoot, useRecoilValue } from 'recoil';
import { networkAtom } from './atom';

function App() {
  return (
    <RecoilRoot>
      <Sid />
    </RecoilRoot>
  );
}

function Sid() {
  const notificationCount = useRecoilValue(networkAtom);
  return (
    <>
      <button>Home</button>
      <button>My Network ({notificationCount >= 100 ? "99+" : notificationCount})</button>
      <button>Jobs</button>
      <button>Messaging</button>
      <button>Notifications</button>
      <button>Me</button>
    </>
  );
}

export default App;
