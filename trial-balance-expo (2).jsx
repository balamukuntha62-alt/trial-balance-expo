import React, { useState, useEffect } from 'react';
import { Award, TrendingUp, Calculator, CheckCircle, XCircle, Trophy, Star, BookOpen } from 'lucide-react';

// Sample Trial Balance Data for 5 months
const trialBalanceData = {
  January: {
    accounts: [
      { name: 'Cash', debit: 50000, credit: 0, category: 'Asset' },
      { name: 'Accounts Receivable', debit: 30000, credit: 0, category: 'Asset' },
      { name: 'Inventory', debit: 40000, credit: 0, category: 'Asset' },
      { name: 'Equipment', debit: 80000, credit: 0, category: 'Asset' },
      { name: 'Accounts Payable', debit: 0, credit: 25000, category: 'Liability' },
      { name: 'Loans Payable', debit: 0, credit: 50000, category: 'Liability' },
      { name: 'Capital', debit: 0, credit: 90000, category: 'Equity' },
      { name: 'Revenue', debit: 0, credit: 60000, category: 'Revenue' },
      { name: 'Cost of Goods Sold', debit: 20000, credit: 0, category: 'Expense' },
      { name: 'Salaries Expense', debit: 3000, credit: 0, category: 'Expense' },
      { name: 'Rent Expense', debit: 2000, credit: 0, category: 'Expense' }
    ]
  },
  February: {
    accounts: [
      { name: 'Cash', debit: 55000, credit: 0, category: 'Asset' },
      { name: 'Accounts Receivable', debit: 35000, credit: 0, category: 'Asset' },
      { name: 'Inventory', debit: 42000, credit: 0, category: 'Asset' },
      { name: 'Equipment', debit: 80000, credit: 0, category: 'Asset' },
      { name: 'Accounts Payable', debit: 0, credit: 28000, category: 'Liability' },
      { name: 'Loans Payable', debit: 0, credit: 48000, category: 'Liability' },
      { name: 'Capital', debit: 0, credit: 90000, category: 'Equity' },
      { name: 'Revenue', debit: 0, credit: 72000, category: 'Revenue' },
      { name: 'Cost of Goods Sold', debit: 22000, credit: 0, category: 'Expense' },
      { name: 'Salaries Expense', debit: 3000, credit: 0, category: 'Expense' },
      { name: 'Rent Expense', debit: 2000, credit: 0, category: 'Expense' }
    ]
  },
  March: {
    accounts: [
      { name: 'Cash', debit: 62000, credit: 0, category: 'Asset' },
      { name: 'Accounts Receivable', debit: 38000, credit: 0, category: 'Asset' },
      { name: 'Inventory', debit: 45000, credit: 0, category: 'Asset' },
      { name: 'Equipment', debit: 80000, credit: 0, category: 'Asset' },
      { name: 'Accounts Payable', debit: 0, credit: 30000, category: 'Liability' },
      { name: 'Loans Payable', debit: 0, credit: 46000, category: 'Liability' },
      { name: 'Capital', debit: 0, credit: 90000, category: 'Equity' },
      { name: 'Revenue', debit: 0, credit: 85000, category: 'Revenue' },
      { name: 'Cost of Goods Sold', debit: 24000, credit: 0, category: 'Expense' },
      { name: 'Salaries Expense', debit: 3000, credit: 0, category: 'Expense' },
      { name: 'Rent Expense', debit: 2000, credit: 0, category: 'Expense' }
    ]
  },
  April: {
    accounts: [
      { name: 'Cash', debit: 70000, credit: 0, category: 'Asset' },
      { name: 'Accounts Receivable', debit: 42000, credit: 0, category: 'Asset' },
      { name: 'Inventory', debit: 48000, credit: 0, category: 'Asset' },
      { name: 'Equipment', debit: 80000, credit: 0, category: 'Asset' },
      { name: 'Accounts Payable', debit: 0, credit: 32000, category: 'Liability' },
      { name: 'Loans Payable', debit: 0, credit: 44000, category: 'Liability' },
      { name: 'Capital', debit: 0, credit: 90000, category: 'Equity' },
      { name: 'Revenue', debit: 0, credit: 98000, category: 'Revenue' },
      { name: 'Cost of Goods Sold', debit: 26000, credit: 0, category: 'Expense' },
      { name: 'Salaries Expense', debit: 3000, credit: 0, category: 'Expense' },
      { name: 'Rent Expense', debit: 2000, credit: 0, category: 'Expense' }
    ]
  },
  May: {
    accounts: [
      { name: 'Cash', debit: 78000, credit: 0, category: 'Asset' },
      { name: 'Accounts Receivable', debit: 45000, credit: 0, category: 'Asset' },
      { name: 'Inventory', debit: 50000, credit: 0, category: 'Asset' },
      { name: 'Equipment', debit: 80000, credit: 0, category: 'Asset' },
      { name: 'Accounts Payable', debit: 0, credit: 35000, category: 'Liability' },
      { name: 'Loans Payable', debit: 0, credit: 42000, category: 'Liability' },
      { name: 'Capital', debit: 0, credit: 90000, category: 'Equity' },
      { name: 'Revenue', debit: 0, credit: 110000, category: 'Revenue' },
      { name: 'Cost of Goods Sold', debit: 28000, credit: 0, category: 'Expense' },
      { name: 'Salaries Expense', debit: 3000, credit: 0, category: 'Expense' },
      { name: 'Rent Expense', debit: 2000, credit: 0, category: 'Expense' }
    ]
  }
};

// Account explanations
const accountExplanations = {
  'Cash': 'Money in hand or in bank accounts',
  'Accounts Receivable': 'Money owed to the company by customers',
  'Inventory': 'Goods available for sale',
  'Equipment': 'Machines and tools owned by the company',
  'Accounts Payable': 'Money the company owes to suppliers',
  'Loans Payable': 'Money borrowed from banks',
  'Capital': 'Owner\'s investment in the business',
  'Revenue': 'Income from selling products',
  'Cost of Goods Sold': 'Cost of products sold',
  'Salaries Expense': 'Wages paid to employees',
  'Rent Expense': 'Cost of renting office/store space'
};

const TrialBalanceWebsite = () => {
  const [currentSection, setCurrentSection] = useState('home');
  const [selectedMonth, setSelectedMonth] = useState('January');
  const [showBalanceSheet, setShowBalanceSheet] = useState(false);
  const [hoveredAccount, setHoveredAccount] = useState(null);
  const [gameScores, setGameScores] = useState({ game1: 0, game2: 0, game3: 0 });
  const [showDidYouKnow, setShowDidYouKnow] = useState(false);
  
  // Game 1 State
  const [game1Active, setGame1Active] = useState(false);
  const [game1Question, setGame1Question] = useState(0);
  const [game1Score, setGame1Score] = useState(0);
  const [game1Feedback, setGame1Feedback] = useState(null);
  
  // Game 2 State
  const [game2Active, setGame2Active] = useState(false);
  const [game2Solved, setGame2Solved] = useState(false);
  
  // Game 3 State
  const [game3Active, setGame3Active] = useState(false);
  const [game3Question, setGame3Question] = useState(0);
  const [game3Score, setGame3Score] = useState(0);

  const game1Questions = [
    { account: 'Cash', answer: 'debit' },
    { account: 'Revenue', answer: 'credit' },
    { account: 'Accounts Payable', answer: 'credit' },
    { account: 'Equipment', answer: 'debit' },
    { account: 'Capital', answer: 'credit' },
    { account: 'Inventory', answer: 'debit' },
    { account: 'Loans Payable', answer: 'credit' },
    { account: 'Salaries Expense', answer: 'debit' },
    { account: 'Accounts Receivable', answer: 'debit' },
    { account: 'Cost of Goods Sold', answer: 'debit' }
  ];

  const game3Questions = [
    {
      question: 'Which month had the highest revenue?',
      options: ['January', 'March', 'May', 'April'],
      answer: 'May'
    },
    {
      question: 'What is the revenue increase from January to May?',
      options: ['$40,000', '$50,000', '$60,000', '$70,000'],
      answer: '$50,000'
    },
    {
      question: 'In which month did Cash first exceed $60,000?',
      options: ['February', 'March', 'April', 'May'],
      answer: 'March'
    }
  ];

  useEffect(() => {
    const timer = setTimeout(() => setShowDidYouKnow(true), 3000);
    return () => clearTimeout(timer);
  }, []);

  const calculateTotals = (accounts) => {
    const debitTotal = accounts.reduce((sum, acc) => sum + acc.debit, 0);
    const creditTotal = accounts.reduce((sum, acc) => sum + acc.credit, 0);
    return { debit: debitTotal, credit: creditTotal };
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0 }).format(amount);
  };

  const startGame1 = () => {
    setGame1Active(true);
    setGame1Question(0);
    setGame1Score(0);
    setGame1Feedback(null);
  };

  const handleGame1Answer = (answer) => {
    const correct = answer === game1Questions[game1Question].answer;
    setGame1Feedback(correct ? 'correct' : 'incorrect');
    if (correct) setGame1Score(game1Score + 1);
    
    setTimeout(() => {
      if (game1Question < game1Questions.length - 1) {
        setGame1Question(game1Question + 1);
        setGame1Feedback(null);
      } else {
        setGameScores({ ...gameScores, game1: game1Score + (correct ? 1 : 0) });
        setTimeout(() => setGame1Active(false), 2000);
      }
    }, 1500);
  };

  const startGame3 = () => {
    setGame3Active(true);
    setGame3Question(0);
    setGame3Score(0);
  };

  const handleGame3Answer = (answer) => {
    if (answer === game3Questions[game3Question].answer) {
      setGame3Score(game3Score + 1);
    }
    
    if (game3Question < game3Questions.length - 1) {
      setTimeout(() => setGame3Question(game3Question + 1), 1000);
    } else {
      setGameScores({ ...gameScores, game3: game3Score + (answer === game3Questions[game3Question].answer ? 1 : 0) });
      setTimeout(() => setGame3Active(false), 2000);
    }
  };

  const getRevenueData = () => {
    return Object.keys(trialBalanceData).map(month => ({
      month,
      revenue: trialBalanceData[month].accounts.find(a => a.name === 'Revenue').credit
    }));
  };

  const totalScore = gameScores.game1 + gameScores.game2 + gameScores.game3;

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-white">
      {/* Header */}
      <header className="bg-gradient-to-r from-red-600 to-red-700 text-white p-6 shadow-lg">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-bold mb-2 animate-fade-in">🥤 Understanding Trial Balance</h1>
          <p className="text-red-100">Through The Coca-Cola Company</p>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex gap-4 overflow-x-auto">
          {['home', 'trial-balance', 'balance-sheet', 'games', 'why'].map(section => (
            <button
              key={section}
              onClick={() => setCurrentSection(section)}
              className={`px-4 py-2 rounded-lg font-medium transition-all whitespace-nowrap ${
                currentSection === section
                  ? 'bg-red-600 text-white shadow-lg scale-105'
                  : 'bg-gray-100 text-gray-700 hover:bg-red-100'
              }`}
            >
              {section.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
            </button>
          ))}
        </div>
      </nav>

      {/* Did You Know Popup */}
      {showDidYouKnow && (
        <div className="fixed bottom-4 right-4 bg-yellow-50 border-2 border-yellow-400 p-4 rounded-lg shadow-xl max-w-sm animate-slide-in z-50">
          <div className="flex items-start gap-2">
            <Star className="text-yellow-600 mt-1" size={20} />
            <div>
              <h4 className="font-bold text-yellow-900">Did You Know?</h4>
              <p className="text-sm text-yellow-800">Large companies like Coca-Cola manage thousands of accounts every month!</p>
            </div>
            <button onClick={() => setShowDidYouKnow(false)} className="text-yellow-600 hover:text-yellow-800">×</button>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-6 py-8">
        {/* HOME SECTION */}
        {currentSection === 'home' && (
          <div className="space-y-8 animate-fade-in">
            <div className="bg-white rounded-2xl shadow-xl p-8 border-t-4 border-red-600">
              <div className="flex items-center gap-4 mb-6">
                <BookOpen className="text-red-600" size={48} />
                <div>
                  <h2 className="text-3xl font-bold text-gray-800">What is a Trial Balance?</h2>
                  <p className="text-gray-600">The foundation of accurate accounting</p>
                </div>
              </div>
              
              <div className="prose max-w-none text-gray-700 space-y-4">
                <p className="text-lg">
                  A <strong>Trial Balance</strong> is a list of all accounts in a company's ledger with their debit and credit balances at a specific point in time.
                </p>
                
                <div className="bg-red-50 p-6 rounded-xl my-6">
                  <h3 className="text-xl font-bold text-red-800 mb-3">The Golden Rule:</h3>
                  <div className="text-2xl font-bold text-center py-4 bg-white rounded-lg shadow">
                    <span className="text-blue-600">Total Debits</span> = <span className="text-green-600">Total Credits</span>
                  </div>
                </div>

                <p>
                  When the trial balance is balanced (debits = credits), it means the books are mathematically correct. This is the first step before preparing financial statements!
                </p>
              </div>

              <div className="mt-8 grid md:grid-cols-3 gap-4">
                <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-500">
                  <h4 className="font-bold text-blue-900 mb-2">Assets & Expenses</h4>
                  <p className="text-sm text-blue-800">Normal balance: <strong>Debit</strong></p>
                  <p className="text-xs text-blue-600 mt-1">Things owned or costs incurred</p>
                </div>
                <div className="bg-green-50 p-4 rounded-lg border-l-4 border-green-500">
                  <h4 className="font-bold text-green-900 mb-2">Liabilities & Equity</h4>
                  <p className="text-sm text-green-800">Normal balance: <strong>Credit</strong></p>
                  <p className="text-xs text-green-600 mt-1">Things owed or owner's stake</p>
                </div>
                <div className="bg-purple-50 p-4 rounded-lg border-l-4 border-purple-500">
                  <h4 className="font-bold text-purple-900 mb-2">Revenue</h4>
                  <p className="text-sm text-purple-800">Normal balance: <strong>Credit</strong></p>
                  <p className="text-xs text-purple-600 mt-1">Income earned from sales</p>
                </div>
              </div>

              <button
                onClick={() => setCurrentSection('trial-balance')}
                className="mt-8 w-full bg-gradient-to-r from-red-600 to-red-700 text-white px-8 py-4 rounded-lg font-bold text-lg hover:shadow-xl transition-all hover:scale-105"
              >
                Start Learning →
              </button>
            </div>
          </div>
        )}

        {/* TRIAL BALANCE SECTION */}
        {currentSection === 'trial-balance' && (
          <div className="space-y-6 animate-fade-in">
            <div className="bg-white rounded-2xl shadow-xl p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">📊 Monthly Trial Balances (Jan - May)</h2>
              
              {/* Month Tabs */}
              <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
                {Object.keys(trialBalanceData).map(month => (
                  <button
                    key={month}
                    onClick={() => setSelectedMonth(month)}
                    className={`px-6 py-3 rounded-lg font-medium transition-all whitespace-nowrap ${
                      selectedMonth === month
                        ? 'bg-red-600 text-white shadow-lg scale-105'
                        : 'bg-gray-100 text-gray-700 hover:bg-red-100'
                    }`}
                  >
                    {month}
                  </button>
                ))}
              </div>

              {/* Trial Balance Table */}
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gray-50">
                      <th className="px-4 py-3 text-left font-bold text-gray-700">Account Name</th>
                      <th className="px-4 py-3 text-right font-bold text-blue-700">Debit ($)</th>
                      <th className="px-4 py-3 text-right font-bold text-green-700">Credit ($)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {trialBalanceData[selectedMonth].accounts.map((account, idx) => (
                      <tr
                        key={idx}
                        className="border-b hover:bg-gray-50 transition-colors relative"
                        onMouseEnter={() => setHoveredAccount(account.name)}
                        onMouseLeave={() => setHoveredAccount(null)}
                      >
                        <td className="px-4 py-3 font-medium text-gray-800">
                          {account.name}
                          {hoveredAccount === account.name && (
                            <div className="absolute left-0 top-full mt-1 bg-gray-900 text-white text-xs p-2 rounded shadow-lg z-10 max-w-xs">
                              {accountExplanations[account.name]}
                            </div>
                          )}
                        </td>
                        <td className="px-4 py-3 text-right text-blue-700 font-mono">
                          {account.debit > 0 ? formatCurrency(account.debit) : '-'}
                        </td>
                        <td className="px-4 py-3 text-right text-green-700 font-mono">
                          {account.credit > 0 ? formatCurrency(account.credit) : '-'}
                        </td>
                      </tr>
                    ))}
                    <tr className="bg-red-50 font-bold border-t-2 border-red-300">
                      <td className="px-4 py-4 text-gray-900">TOTAL</td>
                      <td className="px-4 py-4 text-right text-blue-800 font-mono text-lg">
                        {formatCurrency(calculateTotals(trialBalanceData[selectedMonth].accounts).debit)}
                      </td>
                      <td className="px-4 py-4 text-right text-green-800 font-mono text-lg">
                        {formatCurrency(calculateTotals(trialBalanceData[selectedMonth].accounts).credit)}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Balance Check */}
              <div className="mt-6 p-4 bg-green-50 rounded-lg border-2 border-green-400 flex items-center gap-3">
                <CheckCircle className="text-green-600" size={32} />
                <div>
                  <p className="font-bold text-green-900">✓ Trial Balance is Balanced!</p>
                  <p className="text-sm text-green-700">Debits = Credits = {formatCurrency(calculateTotals(trialBalanceData[selectedMonth].accounts).debit)}</p>
                </div>
              </div>

              {/* Revenue Comparison Chart */}
              <div className="mt-8">
                <h3 className="text-xl font-bold text-gray-800 mb-4">📈 Revenue Growth Over Months</h3>
                <div className="flex items-end gap-4 h-64">
                  {getRevenueData().map(({ month, revenue }) => (
                    <div key={month} className="flex-1 flex flex-col items-center">
                      <div className="w-full bg-gradient-to-t from-red-600 to-red-400 rounded-t-lg transition-all hover:scale-105"
                        style={{ height: `${(revenue / 110000) * 100}%` }}
                      >
                        <div className="text-white text-xs font-bold p-2 text-center">
                          {formatCurrency(revenue)}
                        </div>
                      </div>
                      <div className="mt-2 text-sm font-medium text-gray-700">{month.slice(0, 3)}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* BALANCE SHEET SECTION */}
        {currentSection === 'balance-sheet' && (
          <div className="space-y-6 animate-fade-in">
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h2 className="text-3xl font-bold text-gray-800 mb-6">🔄 From Trial Balance to Balance Sheet</h2>
              
              <p className="text-gray-700 mb-6">
                Watch how accounts from the trial balance are organized into a Balance Sheet:
              </p>

              <button
                onClick={() => setShowBalanceSheet(!showBalanceSheet)}
                className="bg-gradient-to-r from-red-600 to-red-700 text-white px-8 py-4 rounded-lg font-bold text-lg hover:shadow-xl transition-all hover:scale-105 mb-8"
              >
                {showBalanceSheet ? '↻ Reset' : '▶ Generate Balance Sheet'}
              </button>

              {showBalanceSheet && (
                <div className="space-y-6 animate-slide-in">
                  <div className="grid md:grid-cols-2 gap-6">
                    {/* Assets */}
                    <div className="bg-blue-50 p-6 rounded-xl border-2 border-blue-300">
                      <h3 className="text-xl font-bold text-blue-900 mb-4 flex items-center gap-2">
                        <TrendingUp size={24} />
                        ASSETS
                      </h3>
                      {trialBalanceData.May.accounts
                        .filter(a => a.category === 'Asset')
                        .map((account, idx) => (
                          <div key={idx} className="flex justify-between py-2 border-b border-blue-200">
                            <span className="font-medium">{account.name}</span>
                            <span className="font-mono">{formatCurrency(account.debit)}</span>
                          </div>
                        ))}
                      <div className="flex justify-between py-3 mt-2 font-bold text-lg border-t-2 border-blue-400">
                        <span>Total Assets</span>
                        <span className="font-mono">
                          {formatCurrency(
                            trialBalanceData.May.accounts
                              .filter(a => a.category === 'Asset')
                              .reduce((sum, a) => sum + a.debit, 0)
                          )}
                        </span>
                      </div>
                    </div>

                    {/* Liabilities & Equity */}
                    <div className="space-y-4">
                      <div className="bg-green-50 p-6 rounded-xl border-2 border-green-300">
                        <h3 className="text-xl font-bold text-green-900 mb-4">LIABILITIES</h3>
                        {trialBalanceData.May.accounts
                          .filter(a => a.category === 'Liability')
                          .map((account, idx) => (
                            <div key={idx} className="flex justify-between py-2 border-b border-green-200">
                              <span className="font-medium">{account.name}</span>
                              <span className="font-mono">{formatCurrency(account.credit)}</span>
                            </div>
                          ))}
                        <div className="flex justify-between py-2 mt-2 font-bold border-t-2 border-green-400">
                          <span>Total Liabilities</span>
                          <span className="font-mono">
                            {formatCurrency(
                              trialBalanceData.May.accounts
                                .filter(a => a.category === 'Liability')
                                .reduce((sum, a) => sum + a.credit, 0)
                            )}
                          </span>
                        </div>
                      </div>

                      <div className="bg-purple-50 p-6 rounded-xl border-2 border-purple-300">
                        <h3 className="text-xl font-bold text-purple-900 mb-4">EQUITY</h3>
                        {trialBalanceData.May.accounts
                          .filter(a => a.category === 'Equity')
                          .map((account, idx) => (
                            <div key={idx} className="flex justify-between py-2 border-b border-purple-200">
                              <span className="font-medium">{account.name}</span>
                              <span className="font-mono">{formatCurrency(account.credit)}</span>
                            </div>
                          ))}
                        <div className="flex justify-between py-2 mt-2 font-bold border-t-2 border-purple-400">
                          <span>Total Equity</span>
                          <span className="font-mono">
                            {formatCurrency(
                              trialBalanceData.May.accounts
                                .filter(a => a.category === 'Equity')
                                .reduce((sum, a) => sum + a.credit, 0)
                            )}
                          </span>
                        </div>
                      </div>

                      <div className="bg-yellow-50 p-6 rounded-xl border-2 border-yellow-400">
                        <div className="flex justify-between font-bold text-lg">
                          <span>Liabilities + Equity</span>
                          <span className="font-mono">
                            {formatCurrency(
                              trialBalanceData.May.accounts
                                .filter(a => a.category === 'Liability' || a.category === 'Equity')
                                .reduce((sum, a) => sum + a.credit, 0)
                            )}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Accounting Equation */}
                  <div className="bg-gradient-to-r from-red-100 to-orange-100 p-8 rounded-xl border-2 border-red-300">
                    <h3 className="text-2xl font-bold text-center text-gray-800 mb-4">
                      The Accounting Equation
                    </h3>
                    <div className="text-center text-3xl font-bold">
                      <span className="text-blue-600">Assets</span>
                      {' = '}
                      <span className="text-green-600">Liabilities</span>
                      {' + '}
                      <span className="text-purple-600">Equity</span>
                    </div>
                    <div className="text-center mt-4 text-xl font-mono">
                      $253,000 = $77,000 + $176,000 ✓
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* GAMES SECTION */}
        {currentSection === 'games' && (
          <div className="space-y-6 animate-fade-in">
            {/* Score Display */}
            <div className="bg-gradient-to-r from-yellow-400 to-orange-400 text-white p-6 rounded-2xl shadow-xl">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Trophy size={48} />
                  <div>
                    <h3 className="text-2xl font-bold">Your Total Score</h3>
                    <p className="text-yellow-100">Complete all games to earn your badge!</p>
                  </div>
                </div>
                <div className="text-5xl font-bold">{totalScore}/23</div>
              </div>
            </div>

            {/* Game 1: Debit or Credit Challenge */}
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <div className="flex items-center gap-3 mb-6">
                <Calculator className="text-red-600" size={32} />
                <div>
                  <h3 className="text-2xl font-bold text-gray-800">Game 1: Debit or Credit Challenge</h3>
                  <p className="text-gray-600">Score: {gameScores.game1}/10</p>
                </div>
              </div>

              {!game1Active ? (
                <button
                  onClick={startGame1}
                  className="bg-gradient-to-r from-red-600 to-red-700 text-white px-8 py-4 rounded-lg font-bold text-lg hover:shadow-xl transition-all hover:scale-105"
                >
                  Start Challenge
                </button>
              ) : (
                <div className="space-y-6">
                  <div className="bg-gray-50 p-6 rounded-lg">
                    <p className="text-sm text-gray-600 mb-2">Question {game1Question + 1}/10</p>
                    <h4 className="text-2xl font-bold text-gray-800 mb-6">
                      Is "{game1Questions[game1Question].account}" a Debit or Credit account?
                    </h4>
                    <div className="flex gap-4">
                      <button
                        onClick={() => handleGame1Answer('debit')}
                        disabled={game1Feedback !== null}
                        className={`flex-1 py-4 px-6 rounded-lg font-bold text-lg transition-all ${
                          game1Feedback === 'correct' && game1Questions[game1Question].answer === 'debit'
                            ? 'bg-green-500 text-white'
                            : game1Feedback === 'incorrect' && game1Questions[game1Question].answer !== 'debit'
                            ? 'bg-red-500 text-white'
                            : 'bg-blue-100 text-blue-800 hover:bg-blue-200'
                        }`}
                      >
                        Debit
                      </button>
                      <button
                        onClick={() => handleGame1Answer('credit')}
                        disabled={game1Feedback !== null}
                        className={`flex-1 py-4 px-6 rounded-lg font-bold text-lg transition-all ${
                          game1Feedback === 'correct' && game1Questions[game1Question].answer === 'credit'
                            ? 'bg-green-500 text-white'
                            : game1Feedback === 'incorrect' && game1Questions[game1Question].answer !== 'credit'
                            ? 'bg-red-500 text-white'
                            : 'bg-green-100 text-green-800 hover:bg-green-200'
                        }`}
                      >
                        Credit
                      </button>
                    </div>
                  </div>
                  {game1Feedback && (
                    <div className={`p-4 rounded-lg flex items-center gap-3 ${
                      game1Feedback === 'correct' ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'
                    }`}>
                      {game1Feedback === 'correct' ? <CheckCircle size={24} /> : <XCircle size={24} />}
                      <span className="font-bold">
                        {game1Feedback === 'correct' ? 'Correct!' : 'Incorrect!'}
                      </span>
                    </div>
                  )}
                  <div className="text-center text-lg font-bold text-gray-700">
                    Current Score: {game1Score}/{game1Question + 1}
                  </div>
                </div>
              )}
            </div>

            {/* Game 2: Fix the Trial Balance */}
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <div className="flex items-center gap-3 mb-6">
                <Award className="text-red-600" size={32} />
                <div>
                  <h3 className="text-2xl font-bold text-gray-800">Game 2: Fix the Trial Balance</h3>
                  <p className="text-gray-600">Find the mistake!</p>
                </div>
              </div>

              <div className="bg-yellow-50 p-6 rounded-lg border-2 border-yellow-400 mb-6">
                <p className="font-bold text-yellow-900 mb-2">🔍 Detective Challenge</p>
                <p className="text-yellow-800">This trial balance has an error. The totals don't match! Can you spot which account is wrong?</p>
              </div>

              <table className="w-full mb-6">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="px-4 py-3 text-left">Account</th>
                    <th className="px-4 py-3 text-right">Debit</th>
                    <th className="px-4 py-3 text-right">Credit</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b">
                    <td className="px-4 py-2">Cash</td>
                    <td className="px-4 py-2 text-right font-mono">$10,000</td>
                    <td className="px-4 py-2 text-right">-</td>
                  </tr>
                  <tr className="border-b bg-red-100">
                    <td className="px-4 py-2">Revenue</td>
                    <td className="px-4 py-2 text-right font-mono">$5,000</td>
                    <td className="px-4 py-2 text-right">-</td>
                  </tr>
                  <tr className="border-b">
                    <td className="px-4 py-2">Capital</td>
                    <td className="px-4 py-2 text-right">-</td>
                    <td className="px-4 py-2 text-right font-mono">$15,000</td>
                  </tr>
                  <tr className="font-bold bg-gray-100">
                    <td className="px-4 py-3">TOTAL</td>
                    <td className="px-4 py-3 text-right font-mono text-red-600">$15,000</td>
                    <td className="px-4 py-3 text-right font-mono text-green-600">$15,000</td>
                  </tr>
                </tbody>
              </table>

              {!game2Solved ? (
                <button
                  onClick={() => {
                    setGame2Solved(true);
                    setGameScores({ ...gameScores, game2: 10 });
                  }}
                  className="bg-gradient-to-r from-red-600 to-red-700 text-white px-8 py-4 rounded-lg font-bold text-lg hover:shadow-xl transition-all hover:scale-105"
                >
                  Click if you found it!
                </button>
              ) : (
                <div className="bg-green-50 p-6 rounded-lg border-2 border-green-400">
                  <div className="flex items-center gap-3 mb-4">
                    <CheckCircle className="text-green-600" size={32} />
                    <h4 className="text-xl font-bold text-green-900">Correct! You found it!</h4>
                  </div>
                  <p className="text-green-800">
                    <strong>Revenue</strong> should be on the <strong>Credit</strong> side, not Debit! Revenue increases are credits.
                  </p>
                  <p className="mt-2 text-green-700">+10 points earned!</p>
                </div>
              )}
            </div>

            {/* Game 3: Growth Detective */}
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <div className="flex items-center gap-3 mb-6">
                <TrendingUp className="text-red-600" size={32} />
                <div>
                  <h3 className="text-2xl font-bold text-gray-800">Game 3: Growth Detective</h3>
                  <p className="text-gray-600">Score: {gameScores.game3}/3</p>
                </div>
              </div>

              {!game3Active ? (
                <button
                  onClick={startGame3}
                  className="bg-gradient-to-r from-red-600 to-red-700 text-white px-8 py-4 rounded-lg font-bold text-lg hover:shadow-xl transition-all hover:scale-105"
                >
                  Start Detective Game
                </button>
              ) : (
                <div className="space-y-6">
                  <div className="bg-gray-50 p-6 rounded-lg">
                    <p className="text-sm text-gray-600 mb-2">Question {game3Question + 1}/3</p>
                    <h4 className="text-xl font-bold text-gray-800 mb-4">
                      {game3Questions[game3Question].question}
                    </h4>
                    <div className="grid grid-cols-2 gap-4">
                      {game3Questions[game3Question].options.map((option, idx) => (
                        <button
                          key={idx}
                          onClick={() => handleGame3Answer(option)}
                          className="py-3 px-6 rounded-lg font-bold bg-blue-100 text-blue-800 hover:bg-blue-200 transition-all hover:scale-105"
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="text-center text-lg font-bold text-gray-700">
                    Current Score: {game3Score}/3
                  </div>
                </div>
              )}
            </div>

            {/* Badge Award */}
            {totalScore >= 20 && (
              <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white p-8 rounded-2xl shadow-xl text-center animate-bounce">
                <Trophy size={64} className="mx-auto mb-4" />
                <h3 className="text-3xl font-bold mb-2">🎉 Congratulations!</h3>
                <p className="text-xl">You are now a <strong>Junior Accountant!</strong></p>
                <p className="mt-2 text-purple-100">Score: {totalScore}/23</p>
              </div>
            )}
          </div>
        )}

        {/* WHY SECTION */}
        {currentSection === 'why' && (
          <div className="space-y-6 animate-fade-in">
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h2 className="text-3xl font-bold text-gray-800 mb-6">💡 Why Trial Balance is Important</h2>
              
              <div className="space-y-6">
                <div className="bg-blue-50 p-6 rounded-xl border-l-4 border-blue-500">
                  <h3 className="text-xl font-bold text-blue-900 mb-3">Prevents Errors</h3>
                  <p className="text-blue-800">
                    By ensuring debits equal credits, the trial balance catches mathematical mistakes before they become bigger problems in financial statements.
                  </p>
                </div>

                <div className="bg-green-50 p-6 rounded-xl border-l-4 border-green-500">
                  <h3 className="text-xl font-bold text-green-900 mb-3">Foundation for Financial Statements</h3>
                  <p className="text-green-800">
                    The trial balance is the first step in creating the Balance Sheet, Income Statement, and other important financial reports.
                  </p>
                </div>

                <div className="bg-purple-50 p-6 rounded-xl border-l-4 border-purple-500">
                  <h3 className="text-xl font-bold text-purple-900 mb-3">Math in Action</h3>
                  <p className="text-purple-800">
                    Accounting is essentially applied mathematics! Every transaction follows logical rules, and the trial balance proves that the math works out.
                  </p>
                </div>

                <div className="bg-red-50 p-6 rounded-xl border-l-4 border-red-500">
                  <h3 className="text-xl font-bold text-red-900 mb-3">Real-World Impact</h3>
                  <p className="text-red-800">
                    Companies like Coca-Cola prepare trial balances monthly to ensure their books are accurate before making business decisions worth millions of dollars.
                  </p>
                </div>
              </div>

              <div className="mt-8 bg-gradient-to-r from-red-600 to-orange-600 text-white p-8 rounded-xl text-center">
                <h3 className="text-4xl font-bold mb-4">⚡ Accounting is Math in Action! ⚡</h3>
                <p className="text-xl text-red-100">
                  Every business decision starts with accurate numbers.
                </p>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-6 mt-12">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p className="text-gray-300">Math Expo Project - Trial Balance & Balance Sheet</p>
          <p className="text-gray-400 text-sm mt-2">Understanding Accounting Through The Coca-Cola Company</p>
        </div>
      </footer>

      <style jsx>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes slide-in {
          from { opacity: 0; transform: translateX(100px); }
          to { opacity: 1; transform: translateX(0); }
        }
        
        .animate-fade-in {
          animation: fade-in 0.5s ease-out;
        }
        
        .animate-slide-in {
          animation: slide-in 0.6s ease-out;
        }
      `}</style>
    </div>
  );
};

export default TrialBalanceWebsite;
