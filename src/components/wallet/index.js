import React, { useState } from 'react';
import Web3 from 'web3';

const WalletComponent = () => {
  const [web3, setWeb3] = useState(null);
  const [account, setAccount] = useState('');
  const [balance, setBalance] = useState('');
  const [recipient, setRecipient] = useState('');
  const [amount, setAmount] = useState('');
  const [txStatus, setTxStatus] = useState('');

  const connectWallet = async () => {
    if (window.ethereum) {
      try {
        const web3Instance = new Web3(window.ethereum);
        await window.ethereum.request({ method: 'eth_requestAccounts' });
        const accounts = await web3Instance.eth.getAccounts();
        setWeb3(web3Instance);
        setAccount(accounts[0]);
        const bal = await web3Instance.eth.getBalance(accounts[0]);
        setBalance(web3Instance.utils.fromWei(bal, 'ether'));
      } catch (error) {
        setTxStatus('Wallet connection failed');
      }
    } else {
      setTxStatus('MetaMask not detected');
    }
  };

  const sendETH = async (e) => {
    e.preventDefault();
    if (!web3 || !account) {
      setTxStatus('Connect wallet first');
      return;
    }
    try {
      setTxStatus('Sending...');
      await web3.eth.sendTransaction({
        from: account,
        to: recipient,
        value: web3.utils.toWei(amount, 'ether'),
      });
      setTxStatus('Transaction successful!');
    } catch (error) {
      setTxStatus('Transaction failed');
    }
  };

  return (
    <div className="client_box" style={{maxWidth: 400, margin: '0 auto'}}>
      <button onClick={connectWallet} style={{marginBottom: 20}}>
        Connect Wallet
      </button>
      {account && (
        <>
          <div style={{marginBottom: 24}}>
            <h3>Receive ETH</h3>
            <p><strong>Your Address:</strong></p>
            <div style={{display: 'flex', alignItems: 'center'}}>
              <input
                type="text"
                value={account}
                readOnly
                style={{width: '100%', marginRight: 8, fontSize: 13}}
              />
              <button type="button" onClick={() => {navigator.clipboard.writeText(account)}} style={{padding: '6px 12px', fontSize: 13}}>
                Copy
              </button>
            </div>
            <p style={{fontSize: 13, color: '#888', marginTop: 4}}>
              Share this address to receive ETH.
            </p>
            <p><strong>Balance:</strong> {balance} ETH</p>
          </div>
        </>
      )}
      <form onSubmit={sendETH} style={{marginTop: 20}}>
        <h3>Send ETH</h3>
        <input
          type="text"
          placeholder="Recipient Address"
          value={recipient}
          onChange={(e) => setRecipient(e.target.value)}
          required
        />
        <input
          type="number"
          placeholder="Amount (ETH)"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
        />
        <button type="submit">
          Send
        </button>
      </form>
      {txStatus && <p className="status">{txStatus}</p>}
    </div>
  );
};

export default WalletComponent;
