import React, { useEffect, useState } from "react";
import { FaWallet, FaExchangeAlt, FaPlus, FaCreditCard, FaHistory, FaCog, FaSignOutAlt, FaEye, FaEyeSlash } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import AIAssistant from "../components/AIAssistant";
import "../styles/dashboard.css"; // Import the new styles

// Dummy currency conversion rates (you can later fetch from API)
const conversionRates = {
  USD: { XOF: 650, EUR: 0.94 },
  XOF: { USD: 0.00154, EUR: 0.00145 },
};

const Dashboard = () => {
  const navigate = useNavigate();
  const [activePage, setActivePage] = useState("dashboard");
  const [showCardNumber, setShowCardNumber] = useState(false); // State for card visibility
  const [showBalance, setShowBalance] = useState(false); // State for balance visibility
  const [wallets] = useState({
    USD: 31627.8,
    XOF: 31627.8,
  });
  const [transactions] = useState([
    { id: 1, type: "Exchange", amount: 2100, currency: "USD → XOF", status: "Pending", time: "2:30 pm" },
    { id: 2, type: "Send", amount: 1500.99, currency: "USD", status: "Cancelled", time: "1:50 pm" },
    { id: 3, type: "Fund", amount: -130.29, currency: "USD", status: "Successful", time: "11:00 am" },
  ]);

  const [convert, setConvert] = useState({ fromAmount: "", fromCurrency: "USD", toAmount: "", toCurrency: "XOF" });
  const [showSendModal, setShowSendModal] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);

  // Check token
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) navigate("/");
  }, [navigate]);

  // Session timeout
  useEffect(() => {
    let timeout = setTimeout(() => {
      alert("Session expired due to inactivity");
      localStorage.removeItem("token");
      navigate("/");
    }, 15 * 60 * 1000); // 15 min

    const resetTimeout = () => {
      clearTimeout(timeout);
      timeout = setTimeout(() => {
        alert("Session expired due to inactivity");
        localStorage.removeItem("token");
        navigate("/");
      }, 15 * 60 * 1000);
    };

    window.addEventListener("mousemove", resetTimeout);
    window.addEventListener("keypress", resetTimeout);
    return () => {
      window.removeEventListener("mousemove", resetTimeout);
      window.removeEventListener("keypress", resetTimeout);
      clearTimeout(timeout);
    };
  }, [navigate]);

  // Handle Convert Funds
  const handleConvert = () => {
    const rate = conversionRates[convert.fromCurrency][convert.toCurrency];
    setConvert({ ...convert, toAmount: (convert.fromAmount * rate).toFixed(2) });
  };

  // Handle Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: <FaWallet /> },
    { id: "convert", label: "Convert Funds", icon: <FaExchangeAlt /> },
    { id: "wallets", label: "Wallets", icon: <FaWallet /> },
    { id: "transactions", label: "Transactions", icon: <FaHistory /> },
    { id: "cards", label: "Cards & Recipients", icon: <FaCreditCard /> },
    { id: "settings", label: "Settings", icon: <FaCog /> },
  ];

  return (
    <div className="dashboard-container">
      {/* Sidebar */}
      <div className="dash-sidebar">
        <h3 className="dash-brand">VaultCore</h3>
        {navItems.map((item) => (
          <div
            key={item.id}
            className={`dash-nav-item ${activePage === item.id ? "active" : ""}`}
            onClick={() => setActivePage(item.id)}
          >
            <span className="dash-nav-icon">{item.icon}</span>
            <span>{item.label}</span>
          </div>
        ))}
        <div className="dash-nav-item" onClick={handleLogout} style={{ marginTop: "auto" }}>
          <span className="dash-nav-icon"><FaSignOutAlt /></span>
          <span>Logout</span>
        </div>
      </div>

      {/* Main Content */}
      <div className="dash-main">
        <div className="dash-topbar">
          <input type="text" placeholder="Search..." className="dash-search" />
          <div className="dash-user-section">
            <span className="dash-help">Need Help?</span>
            <span className="dash-user-name">Odubiro Omodara</span>
          </div>
        </div>

        {/* Dashboard Page */}
        {activePage === "dashboard" && (
          <>
            <h2 className="dash-welcome">Welcome back, Omodara</h2>

            {/* Wallet Balances */}
            <div className="dash-wallets">
              {Object.keys(wallets).map((curr) => (
                <div key={curr} className="dash-card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <p style={{ margin: 0 }}>{curr} Wallet balance</p>
                    <div onClick={() => setShowBalance(!showBalance)} style={{ cursor: 'pointer', opacity: 0.6 }}>
                      {showBalance ? <FaEyeSlash /> : <FaEye />}
                    </div>
                  </div>
                  <h3 style={{ marginTop: 8 }}>
                    {showBalance
                      ? wallets[curr].toLocaleString(undefined, { style: "currency", currency: curr })
                      : "****"}
                  </h3>
                </div>
              ))}
              {/* Virtual card */}
              <div className="dash-card virtual">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <p style={{ margin: 0 }}>Virtual Card</p>
                  <div onClick={() => setShowCardNumber(!showCardNumber)} style={{ cursor: 'pointer', opacity: 0.8 }}>
                    {showCardNumber ? <FaEyeSlash /> : <FaEye />}
                  </div>
                </div>
                <h4>
                  {showCardNumber ? "4562 1122 4594 7852" : "**** **** **** 7852"}
                </h4>
                <div className="dash-card-details">
                  <span>Odubiro Omodara</span>
                  <span>11/22</span>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="dash-actions">
              <button className="dash-action-btn" onClick={() => setShowSendModal(true)}>
                <FaExchangeAlt /> Send Money
              </button>
              <button className="dash-action-btn" onClick={() => setShowAddModal(true)}>
                <FaPlus /> Add Money
              </button>
            </div>

            {/* Recent Transactions */}
            <h3 className="dash-transactions-title">Recent Transactions</h3>
            <div className="dash-transactions-list">
              {transactions.slice(0, 3).map((t) => {
                const statusClass = t.status === "Successful" ? "status-success" : t.status === "Cancelled" ? "status-cancelled" : "status-pending";
                return (
                  <div key={t.id} className="dash-trans-item">
                    <span>{t.type}</span>
                    <span>{t.amount.toLocaleString()} {t.currency}</span>
                    <span className={`status-indicator ${statusClass}`}>{t.status}</span>
                  </div>
                );
              })}
            </div>
          </>
        )}

        {/* Convert Page */}
        {activePage === "convert" && (
          <>
            <div className="section-header">
              <h2 className="section-title">Convert Funds</h2>
            </div>
            <div className="dash-convert">
              <div className="dash-input-group">
                <div className="dash-input-row">
                  <input
                    type="number"
                    placeholder="You send"
                    value={convert.fromAmount}
                    onChange={(e) => setConvert({ ...convert, fromAmount: e.target.value })}
                    className="dash-convert-input"
                  />
                  <select
                    value={convert.fromCurrency}
                    onChange={(e) => setConvert({ ...convert, fromCurrency: e.target.value })}
                    className="dash-convert-select"
                  >
                    {Object.keys(wallets).map((w) => (
                      <option key={w} value={w}>{w}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="dash-input-group">
                <div className="dash-input-row">
                  <input
                    type="number"
                    placeholder="Recipient"
                    value={convert.toAmount}
                    readOnly
                    className="dash-convert-input"
                  />
                  <select
                    value={convert.toCurrency}
                    onChange={(e) => setConvert({ ...convert, toCurrency: e.target.value })}
                    className="dash-convert-select"
                  >
                    {Object.keys(wallets).map((w) => (
                      <option key={w} value={w}>{w}</option>
                    ))}
                  </select>
                </div>
              </div>
              <button className="dash-convert-btn" onClick={handleConvert}>Continue</button>
            </div>
          </>
        )}

        {/* Wallets Page */}
        {activePage === "wallets" && (
          <>
            <div className="section-header">
              <h2 className="section-title">My Wallets</h2>
              <div style={{ display: 'flex', gap: 16 }}>
                <button
                  onClick={() => setShowBalance(!showBalance)}
                  className="section-btn"
                >
                  {showBalance ? <FaEyeSlash /> : <FaEye />}
                </button>
                <button className="section-btn" onClick={() => setShowAddModal(true)}>+ Add Wallet</button>
              </div>
            </div>
            <div className="wallets-grid">
              {Object.keys(wallets).map((curr) => (
                <div key={curr} className="wallet-item">
                  <div className="wallet-currency">{curr}</div>
                  <div className="wallet-balance">
                    {showBalance
                      ? wallets[curr].toLocaleString(undefined, { style: "currency", currency: curr })
                      : "****"}
                  </div>
                  <button className="section-btn" style={{ marginTop: 16, width: '100%' }}>View Details</button>
                </div>
              ))}
              <div className="wallet-item" style={{ justifyContent: 'center', alignItems: 'center', cursor: 'pointer', borderStyle: 'dashed' }} onClick={() => setShowAddModal(true)}>
                <FaPlus size={32} color="rgba(255,255,255,0.3)" />
                <p style={{ marginTop: 12, color: 'rgba(255,255,255,0.5)' }}>Add New Wallet</p>
              </div>
            </div>
          </>
        )}

        {/* Transactions Page */}
        {activePage === "transactions" && (
          <>
            <div className="section-header">
              <h2 className="section-title">All Transactions</h2>
              <button className="section-btn">Export CSV</button>
            </div>
            <div className="trans-table-container">
              <table className="trans-table">
                <thead>
                  <tr>
                    <th>Type</th>
                    <th>Details</th>
                    <th>Amount</th>
                    <th>Status</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {transactions.map((t) => (
                    <tr key={t.id}>
                      <td>{t.type}</td>
                      <td>{t.currency}</td>
                      <td>{t.amount.toLocaleString()}</td>
                      <td>
                        <span className={`status-indicator ${t.status === "Successful" ? "status-success" : t.status === "Cancelled" ? "status-cancelled" : "status-pending"}`}>
                          {t.status}
                        </span>
                      </td>
                      <td>{t.time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {/* Cards Page */}
        {activePage === "cards" && (
          <>
            <div className="section-header">
              <h2 className="section-title">Cards & Recipients</h2>
              <button className="section-btn">+ New Card</button>
            </div>
            <div className="cards-container">
              <div className="card-wrapper">
                <div className="physical-card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <span style={{ opacity: 0.7 }}>VaultCore Platinum</span>
                    <FaCreditCard size={24} />
                  </div>
                  <div style={{ fontSize: '1.4rem', letterSpacing: 2, fontFamily: 'monospace' }}>
                    4562 1122 4594 7852
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', opacity: 0.9 }}>
                    <span>Odubiro Omodara</span>
                    <span>11/26</span>
                  </div>
                </div>
              </div>
              <div className="card-wrapper">
                <div className="wallet-item" style={{ justifyContent: 'center', alignItems: 'center', minHeight: 200, borderStyle: 'dashed', cursor: 'pointer' }}>
                  <FaPlus size={32} color="rgba(255,255,255,0.3)" />
                  <p style={{ marginTop: 12, color: 'rgba(255,255,255,0.5)' }}>Order Physical Card</p>
                </div>
              </div>
            </div>
          </>
        )}

        {/* Settings Page */}
        {activePage === "settings" && (
          <>
            <div className="section-header">
              <h2 className="section-title">Settings</h2>
            </div>
            <div className="settings-container">
              <div className="settings-group">
                <label className="settings-label">Full Name</label>
                <input type="text" className="settings-input" defaultValue="Odubiro Omodara" />
              </div>
              <div className="settings-group">
                <label className="settings-label">Email Address</label>
                <input type="email" className="settings-input" defaultValue="user@example.com" />
              </div>
              <div className="settings-group">
                <label className="settings-label">Password</label>
                <input type="password" className="settings-input" defaultValue="********" />
              </div>

              <h3 style={{ color: 'white', marginTop: 32, marginBottom: 16 }}>Preferences</h3>
              <div className="settings-toggle">
                <span>Email Notifications</span>
                <input type="checkbox" defaultChecked />
              </div>
              <div className="settings-toggle">
                <span>Two-Factor Authentication</span>
                <input type="checkbox" />
              </div>
            </div>
          </>
        )}

        {showSendModal && (
          <div className="dash-modal-overlay" onClick={() => setShowSendModal(false)}>
            <div className="dash-modal" onClick={(e) => e.stopPropagation()}>
              <h3>Send Money</h3>
              <div className="settings-group" style={{ marginBottom: 16 }}>
                <label className="settings-label">Recipient Email / ID</label>
                <input type="text" className="settings-input" placeholder="user@example.com" />
              </div>
              <div className="settings-group" style={{ marginBottom: 16 }}>
                <label className="settings-label">Amount</label>
                <div style={{ display: 'flex', gap: 10 }}>
                  <input type="number" className="settings-input" placeholder="0.00" />
                  <select className="dash-convert-select" style={{ borderRadius: 12 }}>
                    {Object.keys(wallets).map((w) => (
                      <option key={w} value={w}>{w}</option>
                    ))}
                  </select>
                </div>
              </div>
              <button className="auth-primaryBtn" onClick={() => { alert('Money Sent!'); setShowSendModal(false); }}>
                Send Now
              </button>
              <button className="dash-modal-close" style={{ marginTop: 12 }} onClick={() => setShowSendModal(false)}>
                Cancel
              </button>
            </div>
          </div>
        )}

        {showAddModal && (
          <div className="dash-modal-overlay" onClick={() => setShowAddModal(false)}>
            <div className="dash-modal" onClick={(e) => e.stopPropagation()}>
              <h3>Add Money</h3>
              <div className="settings-group" style={{ marginBottom: 16 }}>
                <label className="settings-label">Payment Method</label>
                <select className="settings-input" style={{ borderRadius: 12 }}>
                  <option>Linked Bank Account (**** 1234)</option>
                  <option>Debit Card (**** 5678)</option>
                  <option>PayPal</option>
                </select>
              </div>
              <div className="settings-group" style={{ marginBottom: 16 }}>
                <label className="settings-label">Amount</label>
                <div style={{ display: 'flex', gap: 10 }}>
                  <input type="number" className="settings-input" placeholder="0.00" />
                  <select className="dash-convert-select" style={{ borderRadius: 12 }}>
                    {Object.keys(wallets).map((w) => (
                      <option key={w} value={w}>{w}</option>
                    ))}
                  </select>
                </div>
              </div>
              <button className="auth-primaryBtn" onClick={() => { alert('Funds Added Successfully!'); setShowAddModal(false); }}>
                Add Funds
              </button>
              <button className="dash-modal-close" style={{ marginTop: 12 }} onClick={() => setShowAddModal(false)}>
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>
      <AIAssistant wallets={wallets} transactions={transactions} />
    </div>
  );
};

export default Dashboard;
