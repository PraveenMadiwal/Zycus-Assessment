import { useEffect, useMemo, useState } from 'react';
import { Check, GitBranch, RefreshCw, Route, WifiOff, X } from 'lucide-react';
import {
  createSuggestion,
  decideSuggestion,
  fetchAgents,
  fetchOrders,
  fetchRoutingStrategy,
  fetchSuggestions,
  setAgentStatus,
  updateRoutingStrategy
} from '../api/client.js';

export function App() {
  const [agents, setAgents] = useState([]);
  const [orders, setOrders] = useState([]);
  const [suggestions, setSuggestions] = useState([]);
  const [strategy, setStrategy] = useState('RULE_BASED');
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const pendingSuggestions = useMemo(
    () => suggestions.filter((suggestion) => suggestion.status === 'PENDING').length,
    [suggestions]
  );

  async function loadData() {
    try {
      const [agentData, orderData, suggestionData, strategyData] = await Promise.all([
        fetchAgents(),
        fetchOrders(),
        fetchSuggestions(),
        fetchRoutingStrategy()
      ]);
      setAgents(agentData);
      setOrders(orderData);
      setSuggestions(suggestionData);
      setStrategy(strategyData.strategy);
      setError('');
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Unable to load dashboard data');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
    const timer = window.setInterval(loadData, 5000);
    return () => window.clearInterval(timer);
  }, []);

  async function runAction(action) {
    setBusy(true);
    try {
      await action();
      await loadData();
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Action failed');
    } finally {
      setBusy(false);
    }
  }

  function badge(value) {
    return <span className={`badge badge-${value.toLowerCase().replaceAll('_', '-')}`}>{value}</span>;
  }

  return (
    <main className="app-shell">
      <header className="topbar">
        <div>
          <h1>Delivery Reassignment Engine</h1>
          <p>Agent availability, order ownership, and reassignment suggestions</p>
        </div>
        <div className="toolbar">
          <div className="segmented" aria-label="Routing strategy">
            {['RULE_BASED', 'AI'].map((option) => (
              <button
                key={option}
                className={strategy === option ? 'active' : ''}
                disabled={busy}
                onClick={() => runAction(() => updateRoutingStrategy(option))}
              >
                <GitBranch size={16} />
                {option === 'RULE_BASED' ? 'Rule' : 'AI'}
              </button>
            ))}
          </div>
          <button className="icon-button" onClick={loadData} disabled={busy} title="Refresh">
            <RefreshCw size={18} />
          </button>
        </div>
      </header>

      <section className="metrics">
        <div>
          <span>Agents</span>
          <strong>{agents.length}</strong>
        </div>
        <div>
          <span>Orders</span>
          <strong>{orders.length}</strong>
        </div>
        <div>
          <span>Pending</span>
          <strong>{pendingSuggestions}</strong>
        </div>
        <div>
          <span>Strategy</span>
          <strong>{strategy}</strong>
        </div>
      </section>

      {error && <div className="alert">{error}</div>}
      {loading ? <div className="loading">Loading dashboard</div> : null}

      <section className="grid">
        <Panel title="Agents">
          <table>
            <thead>
              <tr>
                <th>Code</th>
                <th>Name</th>
                <th>Status</th>
                <th>Active</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {agents.map((agent) => (
                <tr key={agent.id}>
                  <td>{agent.agentCode}</td>
                  <td>{agent.name}</td>
                  <td>{badge(agent.status)}</td>
                  <td>{agent.activeOrderCount}</td>
                  <td className="actions">
                    <button
                      className="danger"
                      disabled={busy || agent.status === 'OFFLINE'}
                      onClick={() => runAction(() => setAgentStatus(agent.id, 'OFFLINE'))}
                      title="Mark offline"
                    >
                      <WifiOff size={16} />
                      Offline
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Panel>

        <Panel title="Orders">
          <table>
            <thead>
              <tr>
                <th>Code</th>
                <th>Agent</th>
                <th>Status</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id}>
                  <td>{order.orderCode}</td>
                  <td>{order.agentCode}</td>
                  <td>{badge(order.status)}</td>
                  <td className="actions">
                    <button
                      disabled={busy || order.status === 'DELIVERED'}
                      onClick={() => runAction(() => createSuggestion(order.id))}
                      title="Suggest reassignment"
                    >
                      <Route size={16} />
                      Suggest
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Panel>
      </section>

      <Panel title="Suggestions">
        <table>
          <thead>
            <tr>
              <th>Order</th>
              <th>From</th>
              <th>To</th>
              <th>Confidence</th>
              <th>Reasoning</th>
              <th>Status</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {suggestions.map((suggestion) => (
              <tr key={suggestion.id}>
                <td>{suggestion.orderCode}</td>
                <td>{suggestion.currentAgentCode}</td>
                <td>{suggestion.suggestedAgentCode}</td>
                <td>{Math.round(suggestion.confidence * 100)}%</td>
                <td className="reasoning">{suggestion.reasoning}</td>
                <td>{badge(suggestion.status)}</td>
                <td className="actions">
                  <button
                    className="success"
                    disabled={busy || suggestion.status !== 'PENDING'}
                    onClick={() => runAction(() => decideSuggestion(suggestion.id, 'ACCEPTED'))}
                    title="Accept"
                  >
                    <Check size={16} />
                    Accept
                  </button>
                  <button
                    className="danger"
                    disabled={busy || suggestion.status !== 'PENDING'}
                    onClick={() => runAction(() => decideSuggestion(suggestion.id, 'REJECTED'))}
                    title="Reject"
                  >
                    <X size={16} />
                    Reject
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Panel>
    </main>
  );
}

function Panel({ title, children }) {
  return (
    <section className="panel">
      <h2>{title}</h2>
      <div className="table-wrap">{children}</div>
    </section>
  );
}
