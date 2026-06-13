/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AppStateProvider } from './contexts/AppStateContext';
import Layout from './components/Layout';

export default function App() {
  return (
    <AppStateProvider>
      <Layout />
    </AppStateProvider>
  );
}

