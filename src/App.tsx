import React, { useState, useEffect, useRef } from 'react';
import {
  Mic,
  History,
  FolderOpen,
  ArrowLeft,
  ArrowRight,
  ChevronRight,
  Check,
  CheckCircle,
  TrendingUp,
  Sparkles,
  Bell,
  LogOut,
  Settings,
  Building,
  LayoutDashboard,
  LineChart,
  FileText,
  Users,
  CreditCard,
  Briefcase,
  GraduationCap,
  User,
  Grid,
  Menu,
  X,
  Send,
  Smartphone,
  Play,
  Activity,
  Zap,
  ShoppingBag,
  Search,
  Plus,
  Trash2,
  Lock,
  PlusCircle,
  Award
} from 'lucide-react';
import { testimonials, useCasesData, defaultDashboards, Dashboard, Feature } from './data';

export default function App() {
  // Views: 'landing' | 'auth' | 'onboarding' | 'dashboard' | 'mobile-insights'
  const [currentView, setCurrentView] = useState<'landing' | 'auth' | 'onboarding' | 'dashboard' | 'mobile-insights'>('landing');
  
  // Auth Screen State
  const [authMethod, setAuthMethod] = useState<'none' | 'google' | 'phone'>('none');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otpCode, setOtpCode] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);

  // Onboarding Setup Wizard States
  const [onboardingStep, setOnboardingStep] = useState<1 | 2 | 3>(1);
  const [profileName, setProfileName] = useState('Alex Rivera');
  const [orgName, setOrgName] = useState('Rivera Solutions');
  const [currency, setCurrency] = useState('USD ($)');
  const [selectedPurposes, setSelectedPurposes] = useState<string[]>(['Business']);
  
  // Custom interactive feature lists per usecase (copied from data on selection)
  const [featuresState, setFeaturesState] = useState<Record<string, string[]>>({
    'Business': ['challan_tracking', 'gst_invoice', 'payroll_mgmt', 'profit_loss'],
    'Student': ['student_analytics', 'logging_marks'],
    'Family Expenses': ['shared_budget', 'utility_mgr', 'grocery_checklist'],
    'Custom': ['custom_logger']
  });

  // Custom search & template states
  const [customSearchQuery, setCustomSearchQuery] = useState('');
  const [customTemplateName, setCustomTemplateName] = useState('My Hybrid Hub');
  const [customSearchTags, setCustomSearchTags] = useState<string[]>(['Workouts', 'Diet Log', 'Book Reading']);

  // Dynamic Dashboard Count setup during onboarding
  const [dashboardCounts, setDashboardCounts] = useState<Record<string, number>>({
    'Business': 1,
    'Student': 1,
    'Family Expenses': 1,
    'Custom': 1
  });

  // Active Dashboards state (initialized with selected onboarding configs)
  const [dashboards, setDashboards] = useState<Dashboard[]>(defaultDashboards);
  const [activeDashboardId, setActiveDashboardId] = useState<string>('dash_abc_traders');

  // Working States for Dashboard Interactions
  const [timeframe, setTimeframe] = useState<'daily' | 'weekly' | 'monthly'>('daily');
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  
  // Custom GST invoice form inputs
  const [invoiceClient, setInvoiceClient] = useState('');
  const [invoiceType, setInvoiceType] = useState('GST Invoice');
  const [invoiceAmount, setInvoiceAmount] = useState('');
  const [invoiceStatus, setInvoiceStatus] = useState<'Completed' | 'Pending'>('Pending');

  // Custom Grade logging inputs
  const [gradeSubject, setGradeSubject] = useState('');
  const [gradeType, setGradeType] = useState('Assignment');
  const [gradeAmount, setGradeAmount] = useState('');

  // Custom Grocery items inputs
  const [newGroceryItem, setNewGroceryItem] = useState('');
  const [groceryItemsList, setGroceryItemsList] = useState<string[]>([
    'Organic Bananas', 'Whole Milk 1L', 'Brown Bread', 'Avocados x3', 'Greek Yogurt'
  ]);
  const [completedGroceries, setCompletedGroceries] = useState<string[]>(['Whole Milk 1L']);

  // Custom Study session inputs
  const [studySubject, setStudySubject] = useState('');
  const [studyHours, setStudyHours] = useState('');

  // Interactive Voice Assistant / Chat state
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState<{ sender: 'user' | 'ai'; text: string; time: string }[]>([
    { sender: 'ai', text: 'Welcome to ByabasAI! I can analyze your metrics, track deliveries, create GST bills, and ledger accounts. How can I assist you today?', time: 'Just now' }
  ]);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Voice Centerpiece microinteraction
  const [voiceActive, setVoiceActive] = useState(false);
  const [voiceText, setVoiceText] = useState('Listening to your query...');
  const [voiceVisualizer, setVoiceVisualizer] = useState(false);

  // Active dashboard computed object
  const activeDashboard = dashboards.find(d => d.id === activeDashboardId) || dashboards[0] || defaultDashboards[0];

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages, isAiLoading]);

  // Handle Dynamic Onboarding submission & workspace generator
  const handleOnboardingSubmit = () => {
    // Compile and set initial dashboards dynamically based on step options
    const compiledDashboards: Dashboard[] = [];

    selectedPurposes.forEach((purpose) => {
      const count = dashboardCounts[purpose] || 1;
      const enabledFeatures = featuresState[purpose] || [];

      for (let i = 1; i <= count; i++) {
        const customName = count > 1 
          ? `${purpose === 'Business' ? 'Business Division' : purpose === 'Student' ? 'Academic Course' : purpose === 'Family Expenses' ? 'Household Budget' : customTemplateName} ${i}`
          : `${purpose === 'Business' ? orgName : purpose === 'Student' ? `${profileName}'s Portal` : purpose === 'Family Expenses' ? 'Home Expenses' : customTemplateName}`;

        const baseMock = defaultDashboards.find(d => d.useCaseType === purpose);

        compiledDashboards.push({
          id: `dyn_${purpose.toLowerCase().replace(/\s+/g, '_')}_${i}_${Date.now()}`,
          name: customName,
          useCaseType: purpose as any,
          features: enabledFeatures,
          metrics: baseMock ? baseMock.metrics : [
            { label: 'Active Tasks', value: '12 Items', growth: '3 New', isPositive: true, type: 'number' },
            { label: 'Log Count', value: '45 entries', growth: '+15%', isPositive: true, type: 'number' },
            { label: 'Completion Rate', value: '88%', growth: 'Goal 90%', isPositive: true, type: 'percentage' },
            { label: 'Primary Owner', value: profileName, type: 'text' }
          ],
          chartTitle: baseMock ? baseMock.chartTitle : 'Weekly Custom Log Frequency',
          chartType: baseMock ? baseMock.chartType : 'bar',
          chartData: baseMock ? baseMock.chartData : [
            { label: 'Mon', value: 3 },
            { label: 'Tue', value: 5 },
            { label: 'Wed', value: 8 },
            { label: 'Thu', value: 4 },
            { label: 'Fri', value: 9 },
            { label: 'Sat', value: 12 },
            { label: 'Sun', value: 6 }
          ],
          tableTitle: baseMock ? baseMock.tableTitle : 'Custom Workspace Activity Feed',
          tableHeaders: baseMock ? baseMock.tableHeaders : ['Activity', 'Category', 'Timestamp', 'Status', 'Weight'],
          tableData: baseMock ? baseMock.tableData : [
            { id: 'c1', name: 'Completed Cardio Log', type: 'Physical', date: 'Jul 18, 2026', status: 'Completed', amount: 45 },
            { id: 'c2', name: 'Updated Financial Ledger', type: 'Accounts', date: 'Jul 17, 2026', status: 'Completed', amount: 100 },
            { id: 'c3', name: 'Scheduled ByabasAI sync', type: 'System', date: 'Jul 18, 2026', status: 'Pending', amount: 1 }
          ],
          logs: baseMock ? baseMock.logs : [
            { id: 'cl1', date: '2026-07-18', description: 'System database optimized', value: 'Success' }
          ]
        });
      }
    });

    if (compiledDashboards.length > 0) {
      setDashboards(compiledDashboards);
      setActiveDashboardId(compiledDashboards[0].id);
    }
    
    // Switch to step 3: simulated machine compilation
    setOnboardingStep(3);

    setTimeout(() => {
      setCurrentView('dashboard');
    }, 4000); // 4 seconds compilation screen
  };

  // Add a dashboard dynamically from the main workspace
  const handleAddNewDashboard = (type: 'Business' | 'Student' | 'Family Expenses' | 'Custom') => {
    const nextIdx = dashboards.filter(d => d.useCaseType === type).length + 1;
    const dynamicId = `dyn_add_${type.toLowerCase().replace(/\s+/g, '_')}_${Date.now()}`;
    const baseMock = defaultDashboards.find(d => d.useCaseType === type) || defaultDashboards[0];

    const newDash: Dashboard = {
      ...baseMock,
      id: dynamicId,
      name: `${type === 'Business' ? 'Branch Business' : type === 'Student' ? 'Class Subject' : type === 'Family Expenses' ? 'Seasonal Budget' : 'My Template'} ${nextIdx}`,
      tableData: [...baseMock.tableData],
      logs: [...baseMock.logs]
    };

    setDashboards(prev => [...prev, newDash]);
    setActiveDashboardId(dynamicId);
    
    setChatMessages(prev => [...prev, {
      sender: 'ai',
      text: `Initialized new ${type} dashboard successfully: "${newDash.name}". All sub-features have been enabled.`,
      time: 'Just now'
    }]);
  };

  // Handle manual interaction submission for feature modules (Invoices, Grades, Groceries, Study)
  const handleAddInvoice = (e: React.FormEvent) => {
    e.preventDefault();
    if (!invoiceClient || !invoiceAmount) return;

    const newRecord = {
      id: `inv_new_${Date.now()}`,
      name: invoiceClient,
      type: invoiceType,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }),
      status: invoiceStatus,
      amount: invoiceStatus === 'Completed' ? parseFloat(invoiceAmount) : -parseFloat(invoiceAmount)
    };

    setDashboards(prev => prev.map(d => {
      if (d.id === activeDashboardId) {
        return {
          ...d,
          tableData: [newRecord, ...d.tableData],
          logs: [{ id: `log_${Date.now()}`, date: 'Today', description: `Issued GST Invoice to ${invoiceClient}`, value: `₹${parseFloat(invoiceAmount).toLocaleString()}` }, ...d.logs]
        };
      }
      return d;
    }));

    setInvoiceClient('');
    setInvoiceAmount('');
    
    setChatMessages(prev => [...prev, {
      sender: 'ai',
      text: `GST invoice generated for ${invoiceClient} worth ₹${parseFloat(invoiceAmount).toLocaleString()}. Logged into active ledger.`,
      time: 'Just now'
    }]);
  };

  const handleAddGrade = (e: React.FormEvent) => {
    e.preventDefault();
    if (!gradeSubject || !gradeAmount) return;

    const newRecord = {
      id: `gr_new_${Date.now()}`,
      name: gradeSubject,
      type: gradeType,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }),
      status: 'Completed',
      amount: parseInt(gradeAmount)
    };

    setDashboards(prev => prev.map(d => {
      if (d.id === activeDashboardId) {
        return {
          ...d,
          tableData: [newRecord, ...d.tableData],
          logs: [{ id: `log_${Date.now()}`, date: 'Today', description: `Logged assessment score for ${gradeSubject}`, value: `${gradeAmount}/100` }, ...d.logs]
        };
      }
      return d;
    }));

    setGradeSubject('');
    setGradeAmount('');

    setChatMessages(prev => [...prev, {
      sender: 'ai',
      text: `Logged ${gradeType} grade of ${gradeAmount}% for ${gradeSubject}. GPA calculations have been updated dynamically.`,
      time: 'Just now'
    }]);
  };

  const handleAddGrocery = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGroceryItem.trim()) return;

    setGroceryItemsList(prev => [...prev, newGroceryItem.trim()]);
    setNewGroceryItem('');
  };

  const toggleGroceryComplete = (item: string) => {
    setCompletedGroceries(prev => 
      prev.includes(item) ? prev.filter(g => g !== item) : [...prev, item]
    );
  };

  // Chat Submission to server-side Gemini Chat Proxy
  const handleSendMessage = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!chatInput.trim()) return;

    const userMsgText = chatInput;
    setChatInput('');
    setChatMessages(prev => [...prev, { sender: 'user', text: userMsgText, time: 'Just now' }]);
    setIsAiLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: userMsgText,
          context: {
            userProfile: { profileName, orgName, currency },
            activeDashboard: {
              name: activeDashboard.name,
              type: activeDashboard.useCaseType,
              metrics: activeDashboard.metrics,
              recentEntries: activeDashboard.tableData,
              featuresList: activeDashboard.features
            }
          }
        }),
      });

      const data = await response.json();
      if (response.ok && data.text) {
        setChatMessages(prev => [...prev, { sender: 'ai', text: data.text, time: 'Just now' }]);
      } else {
        setChatMessages(prev => [...prev, { sender: 'ai', text: `Failed to synthesize model response. Error: ${data.error || 'Unknown error'}`, time: 'Just now' }]);
      }
    } catch (error: any) {
      console.error(error);
      // Beautiful robust contextual fallback
      setTimeout(() => {
        let fallbackText = `Let me check your active "${activeDashboard.name}" portal ledger. `;
        
        if (activeDashboard.useCaseType === 'Business') {
          if (userMsgText.toLowerCase().includes('revenue') || userMsgText.toLowerCase().includes('earn')) {
            fallbackText += `Total business revenue stands at $128,430.00 (showing strong 12.5% growth).`;
          } else if (userMsgText.toLowerCase().includes('invoice') || userMsgText.toLowerCase().includes('gst')) {
            fallbackText += `You have 18 pending GST invoices. Recent invoice #1042 for Acme Sales worth $3,100 was issued successfully.`;
          } else {
            fallbackText += `Your operations are running cleanly at 92% efficiency rating. Would you like me to draft a summary report?`;
          }
        } else if (activeDashboard.useCaseType === 'Student') {
          if (userMsgText.toLowerCase().includes('grade') || userMsgText.toLowerCase().includes('gpa') || userMsgText.toLowerCase().includes('marks')) {
            fallbackText += `Your semester GPA is at 3.82. Your highest score is 92% in Distributed Systems midterm exam.`;
          } else {
            fallbackText += `You have logged 42.5 study hours this week, beating your average session targets. Keep it up!`;
          }
        } else {
          fallbackText += `I'm connected offline to your household expense sync ledger. Sunset Heights budget usage is currently at 45% ($1,850.20 spent from $3,200 allocation).`;
        }

        setChatMessages(prev => [...prev, { sender: 'ai', text: fallbackText, time: 'Just now' }]);
      }, 1000);
    } finally {
      setIsAiLoading(false);
    }
  };

  // Simulating the voice mic transcription flow
  const triggerVoiceActivation = () => {
    setVoiceActive(true);
    setVoiceVisualizer(true);
    setVoiceText('Listening carefully to your command...');

    setTimeout(() => {
      // simulate speech recognition result
      if (activeDashboard.useCaseType === 'Business') {
        setVoiceText('"What is my current total business revenue?"');
      } else if (activeDashboard.useCaseType === 'Student') {
        setVoiceText('"How many study hours have I logged this semester?"');
      } else {
        setVoiceText('"What is our household budget balance?"');
      }
    }, 2200);

    setTimeout(() => {
      setVoiceVisualizer(false);
      const transcribedQuery = activeDashboard.useCaseType === 'Business'
        ? "What is my current total business revenue?"
        : activeDashboard.useCaseType === 'Student'
        ? "How many study hours have I logged this semester?"
        : "What is our household budget balance?";

      setChatInput(transcribedQuery);
      setVoiceActive(false);

      // Trigger standard AI response fetch using transcription query
      setChatMessages(prev => [...prev, { sender: 'user', text: transcribedQuery, time: 'Just now' }]);
      setIsAiLoading(true);

      setTimeout(() => {
        let answer = "";
        if (activeDashboard.useCaseType === 'Business') {
          answer = "According to your real-time ABC Traders ledger, your current business revenue is $128,430.00, representing +12.5% progress month-over-month.";
        } else if (activeDashboard.useCaseType === 'Student') {
          answer = "You have logged exactly 42.5 hours of dedicated study sessions. This is 5 hours higher than your last semester average.";
        } else {
          answer = "Your Sunset Heights household budget has $1,349.80 remaining out of the $3,200.00 monthly cap (45% utilized).";
        }

        setChatMessages(prev => [...prev, { sender: 'ai', text: answer, time: 'Just now' }]);
        setIsAiLoading(false);
      }, 1200);

    }, 4500);
  };

  // Interactive quick purpose toggle helper
  const handlePurposeCheckToggle = (pId: string) => {
    setSelectedPurposes(prev => 
      prev.includes(pId) ? prev.filter(id => id !== pId) : [...prev, pId]
    );
  };

  const handleFeatureToggle = (purposeId: string, featureId: string) => {
    setFeaturesState(prev => {
      const current = prev[purposeId] || [];
      const updated = current.includes(featureId)
        ? current.filter(id => id !== featureId)
        : [...current, featureId];
      return { ...prev, [purposeId]: updated };
    });
  };

  const incrementDashboardCount = (purpose: string) => {
    setDashboardCounts(prev => ({ ...prev, [purpose]: (prev[purpose] || 1) + 1 }));
  };

  const decrementDashboardCount = (purpose: string) => {
    setDashboardCounts(prev => ({ 
      ...prev, 
      [purpose]: Math.max(1, (prev[purpose] || 1) - 1) 
    }));
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0f131d] text-[#dfe2f1] font-sans antialiased relative selection:bg-[#5856d6]/30 overflow-x-hidden">
      
      {/* Background ambient light effects */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[60vw] h-[60vw] bg-[#5E5CE6]/6 rounded-full blur-[140px] animate-pulse" style={{ animationDuration: '8s' }}></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] bg-[#BF5AF2]/6 rounded-full blur-[140px] animate-pulse" style={{ animationDuration: '10s', animationDelay: '-3s' }}></div>
      </div>

      {/* TOP HIGH-FIDELITY SIMULATION SWITCHER HEADER */}
      <div className="sticky top-0 z-[100] w-full bg-[#171b26]/95 backdrop-blur-md border-b border-[#ffffff]/10 px-4 py-2.5 flex flex-col md:flex-row items-center justify-between gap-3 shadow-xl">
        <div className="flex items-center gap-2">
          <span className="flex h-2.5 w-2.5 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-indigo-500"></span>
          </span>
          <span className="text-xs font-mono tracking-wider uppercase text-[#c7c4d6]/90 font-bold flex items-center gap-1.5">
            ByabasAI Prototype <span className="text-[10px] text-gray-500 font-normal">v3.0</span>
          </span>
        </div>
        
        {/* Navigation Selector Shell */}
        <div className="flex flex-wrap items-center justify-center gap-1.5">
          <button 
            onClick={() => setCurrentView('landing')}
            className={`px-3 py-1.5 rounded-lg text-[11px] font-semibold transition-all duration-200 ${
              currentView === 'landing' 
                ? 'bg-[#5856d6] text-white shadow-lg' 
                : 'bg-[#1c1f2a] text-[#c7c4d6] hover:bg-[#313540] hover:text-white'
            }`}
          >
            Product Landing
          </button>
          
          <button 
            onClick={() => setCurrentView('auth')}
            className={`px-3 py-1.5 rounded-lg text-[11px] font-semibold transition-all duration-200 ${
              currentView === 'auth' 
                ? 'bg-[#5856d6] text-white shadow-lg' 
                : 'bg-[#1c1f2a] text-[#c7c4d6] hover:bg-[#313540] hover:text-white'
            }`}
          >
            Secure Sign-up
          </button>

          <button 
            onClick={() => {
              setCurrentView('onboarding');
              setOnboardingStep(1);
            }}
            className={`px-3 py-1.5 rounded-lg text-[11px] font-semibold transition-all duration-200 ${
              currentView === 'onboarding' 
                ? 'bg-[#5856d6] text-white shadow-lg' 
                : 'bg-[#1c1f2a] text-[#c7c4d6] hover:bg-[#313540] hover:text-white'
            }`}
          >
            Onboarding Wizard
          </button>
          
          <button 
            onClick={() => setCurrentView('dashboard')}
            className={`px-3 py-1.5 rounded-lg text-[11px] font-semibold transition-all duration-200 ${
              currentView === 'dashboard' 
                ? 'bg-[#5856d6] text-white shadow-lg' 
                : 'bg-[#1c1f2a] text-[#c7c4d6] hover:bg-[#313540] hover:text-white'
            }`}
          >
            Dynamic Workspace
          </button>
          
          <button 
            onClick={() => setCurrentView('mobile-insights')}
            className={`px-3 py-1.5 rounded-lg text-[11px] font-semibold transition-all duration-200 ${
              currentView === 'mobile-insights' 
                ? 'bg-[#5856d6] text-white shadow-lg' 
                : 'bg-[#1c1f2a] text-[#c7c4d6] hover:bg-[#313540] hover:text-white'
            }`}
          >
            Mobile App View
          </button>
        </div>
      </div>

      {/* RENDER ACTIVE SCREEN VIEW */}
      <div className="flex-grow flex flex-col">
        
        {/* VIEW 1: TRADITIONAL PRODUCT LANDING PAGE */}
        {currentView === 'landing' && (
          <div className="flex-grow flex flex-col">
            {/* Landing Navigation Header */}
            <header className="sticky top-0 w-full z-40 bg-[#0f131d]/85 backdrop-blur-md border-b border-[#ffffff]/5">
              <div className="flex justify-between items-center h-16 px-6 max-w-7xl mx-auto w-full">
                <div className="flex items-center gap-8">
                  <span className="font-sans text-2xl font-black tracking-tight bg-gradient-to-r from-[#5E5CE6] to-[#BF5AF2] bg-clip-text text-transparent flex items-center gap-2">
                    <Sparkles className="w-6 h-6 text-[#c2c1ff]" /> ByabasAI
                  </span>
                  <nav className="hidden md:flex gap-6 items-center">
                    <a className="text-xs font-mono font-bold tracking-wider uppercase text-[#c2c1ff]" href="#">Home</a>
                    <a className="text-xs font-mono text-gray-400 hover:text-white" href="#features">Features</a>
                    <a className="text-xs font-mono text-gray-400 hover:text-white" href="#testimonials">Testimonials</a>
                    <a className="text-xs font-mono text-gray-400 hover:text-white" href="#pricing">Pricing</a>
                    <a className="text-xs font-mono text-gray-400 hover:text-white" href="#">Docs</a>
                  </nav>
                </div>
                <button 
                  onClick={() => setCurrentView('auth')}
                  className="bg-[#5856d6] text-white px-5 py-2 rounded-full font-bold text-xs hover:shadow-[0_0_15px_rgba(88,86,214,0.5)] active:scale-95 transition-all"
                >
                  Try ByabasAI
                </button>
              </div>
            </header>

            {/* Hero Banner Section */}
            <section className="max-w-7xl mx-auto px-6 pt-16 pb-12 text-center relative z-10 flex-grow flex flex-col items-center justify-center">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#ffffff]/10 bg-[#ffffff]/5 mb-6">
                <Sparkles className="w-4 h-4 text-[#c2c1ff]" />
                <span className="text-[10px] font-mono font-bold tracking-widest text-[#c2c1ff] uppercase">Next-Gen Business & Life Ledger</span>
              </div>
              
              <h1 className="text-4xl md:text-7xl font-extrabold text-white tracking-tight mb-6 leading-tight max-w-4xl mx-auto">
                Run Your Operations.<br />Organize Your Life. <span className="bg-gradient-to-r from-[#5E5CE6] to-[#BF5AF2] bg-clip-text text-transparent">Just Speak.</span>
              </h1>
              
              <p className="text-base md:text-lg text-[#c7c4d6]/80 max-w-2xl mx-auto mb-10 leading-relaxed">
                ByabasAI is the world’s first conversational multi-dashboard operating system. Generate GST bills, audit class grades, schedule domestic budgets, and control templates with voice.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16 w-full max-w-md">
                <button 
                  onClick={() => setCurrentView('auth')}
                  className="w-full sm:w-auto bg-gradient-to-r from-[#5E5CE6] to-[#BF5AF2] text-white px-8 py-3.5 rounded-full font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg hover:shadow-[0_0_20px_rgba(94,92,230,0.4)] active:scale-95 transition-all"
                >
                  <Mic className="w-4.5 h-4.5 animate-pulse" />
                  Try ByabasAI Free
                </button>
                <button 
                  onClick={() => setCurrentView('dashboard')}
                  className="w-full sm:w-auto bg-[#ffffff]/5 hover:bg-[#ffffff]/10 text-white px-8 py-3.5 rounded-full font-bold text-xs uppercase tracking-wider border border-[#ffffff]/10 active:scale-95 transition-all"
                >
                  Live Sandbox
                </button>
              </div>

              {/* Floating Dashboard Card Mockup Display */}
              <div className="relative w-full max-w-4xl h-[340px] bg-[#171b26]/40 rounded-[32px] border border-[#ffffff]/5 p-6 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#0f131d] z-10 pointer-events-none"></div>
                
                {/* Simulated Grid wireframe */}
                <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:20px_20px]"></div>

                {/* Left Card: Customer Request */}
                <div className="absolute top-6 left-6 md:left-12 w-64 bg-[#1c1f2a]/95 backdrop-blur-md border border-[#ffffff]/10 p-4 rounded-xl shadow-2xl transition-all hover:scale-105 duration-300">
                  <div className="flex items-center gap-3 mb-2.5">
                    <div className="w-8 h-8 rounded-full bg-[#313540] flex items-center justify-center">
                      <User className="w-4 h-4 text-[#c2c1ff]" />
                    </div>
                    <div className="text-left">
                      <p className="text-[11px] font-bold text-white">Anjali S.</p>
                      <p className="text-[9px] text-[#c7c4d6]/60">Bakery Owner</p>
                    </div>
                  </div>
                  <p className="text-left text-xs text-[#c7c4d6] font-mono leading-relaxed">"ByabasAI, log raw material invoice ₹4,500 and file delivery challan."</p>
                </div>

                {/* Right Card: AI Response action confirmation */}
                <div className="absolute top-16 right-6 md:right-12 w-72 bg-[#1c1f2a]/95 backdrop-blur-md border border-[#5e5ce6]/30 p-4 rounded-xl shadow-2xl transition-all hover:scale-105 duration-300 z-20">
                  <div className="flex items-center gap-3 mb-2.5">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-[#5E5CE6] to-[#BF5AF2] flex items-center justify-center">
                      <Sparkles className="w-4 h-4 text-white" />
                    </div>
                    <div className="text-left">
                      <p className="text-[11px] font-bold text-white">ByabasAI Central</p>
                      <p className="text-[9px] text-[#c2c1ff]">Active Response</p>
                    </div>
                  </div>
                  <div className="space-y-2 text-left text-xs leading-relaxed">
                    <p className="text-white">Logged transaction worth <span className="text-emerald-400 font-bold">₹4,500</span>.</p>
                    <div className="bg-[#171b26] rounded-lg p-2 flex items-center justify-between border border-[#ffffff]/5">
                      <span className="text-[9px] text-[#c7c4d6]/60 uppercase">Challan Status</span>
                      <span className="text-[9px] text-green-400 bg-green-500/10 px-2 py-0.5 rounded font-mono font-bold">DISPATCHED</span>
                    </div>
                  </div>
                </div>

                {/* Center Bottom Card: Student Academic Metric */}
                <div className="absolute bottom-6 left-1/3 w-64 bg-[#1c1f2a]/95 backdrop-blur-md border border-[#ffffff]/10 p-4 rounded-xl shadow-2xl hidden md:block transition-all hover:scale-105 duration-300 z-20">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-7 h-7 rounded-full bg-[#4b8eff]/10 flex items-center justify-center text-[#4b8eff]">
                      <GraduationCap className="w-4 h-4" />
                    </div>
                    <p className="text-[11px] font-bold text-white">Academic Grade Sync</p>
                  </div>
                  <p className="text-left text-[11px] text-[#c7c4d6]">Your cumulative GPA is currently 3.82. You logged 42.5 hours of focus study.</p>
                </div>
              </div>
            </section>

            {/* Features Section */}
            <section id="features" className="max-w-7xl mx-auto px-6 py-20 border-t border-[#ffffff]/5">
              <div className="text-center mb-16">
                <h2 className="text-2xl md:text-4xl font-extrabold text-white mb-3">Modular Capabilities. Integrated Workspace.</h2>
                <p className="text-sm text-[#c7c4d6] max-w-xl mx-auto">ByabasAI morphs to fit your vertical instantly. Toggle features or create custom databases in seconds.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="bg-[#1c1f2a]/40 border border-[#ffffff]/10 p-6 rounded-2xl">
                  <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center mb-4 text-[#c2c1ff]">
                    <Briefcase className="w-5 h-5" />
                  </div>
                  <h4 className="text-base font-bold text-white mb-2">Corporate Ledger</h4>
                  <p className="text-xs text-[#c7c4d6]/80 leading-relaxed">Challan tracking, payroll registers, GST-compliant invoicing, and profit-loss ledgers.</p>
                </div>

                <div className="bg-[#1c1f2a]/40 border border-[#ffffff]/10 p-6 rounded-2xl">
                  <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center mb-4 text-[#e8b3ff]">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <h4 className="text-base font-bold text-white mb-2">Academic Portal</h4>
                  <p className="text-xs text-[#c7c4d6]/80 leading-relaxed">Assignment marks tracking, academic monthly budgets, and study hour organizers.</p>
                </div>

                <div className="bg-[#1c1f2a]/40 border border-[#ffffff]/10 p-6 rounded-2xl">
                  <div className="w-10 h-10 rounded-xl bg-pink-500/10 flex items-center justify-center mb-4 text-pink-300">
                    <Users className="w-5 h-5" />
                  </div>
                  <h4 className="text-base font-bold text-white mb-2">Domestic Budgets</h4>
                  <p className="text-xs text-[#c7c4d6]/80 leading-relaxed">Shared household expense caps, bill calendars, and interactive smart grocery checklists.</p>
                </div>

                <div className="bg-[#1c1f2a]/40 border border-[#ffffff]/10 p-6 rounded-2xl">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center mb-4 text-emerald-300">
                    <Grid className="w-5 h-5" />
                  </div>
                  <h4 className="text-base font-bold text-white mb-2">Custom Templates</h4>
                  <p className="text-xs text-[#c7c4d6]/80 leading-relaxed">Search arbitrary database parameters and create tailored templates for anything.</p>
                </div>
              </div>
            </section>

            {/* Testimonials Section */}
            <section id="testimonials" className="max-w-7xl mx-auto px-6 py-16 border-t border-[#ffffff]/5">
              <div className="text-center mb-16">
                <h2 className="text-2xl md:text-4xl font-extrabold text-white mb-3">Loved by Builders, Tutors, and Families</h2>
                <p className="text-sm text-[#c7c4d6] max-w-md mx-auto">See how ByabasAI replaces fragmented spreadsheets with unified verbal intelligence.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {testimonials.map((test) => (
                  <div key={test.id} className="bg-[#1c1f2a]/30 border border-[#ffffff]/5 p-6 rounded-2xl flex flex-col justify-between">
                    <p className="text-xs text-[#c7c4d6] italic leading-relaxed mb-6">"{test.quote}"</p>
                    <div className="flex items-center gap-3">
                      <img referrerPolicy="no-referrer" src={test.avatar} alt={test.name} className="w-9 h-9 rounded-full object-cover" />
                      <div className="text-left">
                        <h4 className="text-xs font-bold text-white">{test.name}</h4>
                        <p className="text-[10px] text-[#c2c1ff]">{test.role}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Pricing Section */}
            <section id="pricing" className="max-w-7xl mx-auto px-6 py-20 border-t border-[#ffffff]/5 text-center">
              <div className="mb-12">
                <h2 className="text-2xl md:text-4xl font-extrabold text-white mb-2">Simple, Contextual Pricing</h2>
                <p className="text-xs text-[#c7c4d6] max-w-sm mx-auto">Get absolute conversational control of your datasets instantly.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto text-left">
                {/* Starter Plan */}
                <div className="bg-[#1c1f2a]/50 border border-[#ffffff]/10 p-8 rounded-2xl relative">
                  <h3 className="text-lg font-bold text-white mb-1">Starter Ledger</h3>
                  <p className="text-xs text-[#c7c4d6]/60 mb-6">For students and individual hobbyists</p>
                  <p className="text-3xl font-bold font-mono text-white mb-6">$0 <span className="text-xs text-gray-500 font-normal">/ month</span></p>
                  <ul className="space-y-3 text-xs text-[#c7c4d6] mb-8">
                    <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> 1 Active Dashboard</li>
                    <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> Custom Grade Organizers</li>
                    <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> Basic Voice Assistance</li>
                  </ul>
                  <button onClick={() => setCurrentView('auth')} className="w-full py-2.5 bg-[#313540] hover:bg-white hover:text-[#0f131d] font-bold text-xs rounded-xl transition-all">
                    Register Free
                  </button>
                </div>

                {/* Pro Plan */}
                <div className="bg-[#1c1f2a]/80 border-2 border-[#5e5ce6] p-8 rounded-2xl relative">
                  <div className="absolute top-0 right-6 -translate-y-1/2 bg-[#5e5ce6] text-white text-[10px] uppercase font-mono font-bold tracking-widest px-3 py-1 rounded-full">
                    Recommended
                  </div>
                  <h3 className="text-lg font-bold text-white mb-1">Business Pro</h3>
                  <p className="text-xs text-[#c7c4d6]/60 mb-6">For entrepreneurs and scaling shops</p>
                  <p className="text-3xl font-bold font-mono text-white mb-6">$19 <span className="text-xs text-gray-500 font-normal">/ month</span></p>
                  <ul className="space-y-3 text-xs text-[#c7c4d6] mb-8">
                    <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> Multiple Dashboards allowed</li>
                    <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> GST Invoice & Challan tools</li>
                    <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> Gemini-Driven Conversation</li>
                    <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> Direct CSV/PDF export</li>
                  </ul>
                  <button onClick={() => setCurrentView('auth')} className="w-full py-2.5 bg-gradient-to-r from-[#5E5CE6] to-[#BF5AF2] text-white font-bold text-xs rounded-xl hover:shadow-lg transition-all">
                    Upgrade to Pro
                  </button>
                </div>

                {/* Enterprise Plan */}
                <div className="bg-[#1c1f2a]/50 border border-[#ffffff]/10 p-8 rounded-2xl relative">
                  <h3 className="text-lg font-bold text-white mb-1">Corporate Core</h3>
                  <p className="text-xs text-[#c7c4d6]/60 mb-6">For larger operations & team networks</p>
                  <p className="text-3xl font-bold font-mono text-white mb-6">$49 <span className="text-xs text-gray-500 font-normal">/ month</span></p>
                  <ul className="space-y-3 text-xs text-[#c7c4d6] mb-8">
                    <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> Unlimited Custom Dashboards</li>
                    <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> Team payroll & permissions</li>
                    <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> Dedicated voice channel API</li>
                  </ul>
                  <button onClick={() => setCurrentView('auth')} className="w-full py-2.5 bg-[#313540] hover:bg-white hover:text-[#0f131d] font-bold text-xs rounded-xl transition-all">
                    Contact Sales
                  </button>
                </div>
              </div>
            </section>

            {/* Footer */}
            <footer className="bg-[#171b26]/50 border-t border-[#ffffff]/5 py-8 text-center text-xs text-[#c7c4d6]/50">
              <p>© 2026 ByabasAI Inc. All rights reserved. Built for conversational business automation.</p>
            </footer>
          </div>
        )}

        {/* VIEW 2: AUTH SIGN-UP / PHONE NUMBER LOGIN */}
        {currentView === 'auth' && (
          <div className="flex-grow flex items-center justify-center p-6 min-h-[70vh]">
            <div className="w-full max-w-md bg-[#1c1f2a] border border-[#ffffff]/10 p-8 rounded-3xl shadow-2xl space-y-6 text-center">
              
              <div className="space-y-2">
                <span className="font-sans text-3xl font-black tracking-tight bg-gradient-to-r from-[#5E5CE6] to-[#BF5AF2] bg-clip-text text-transparent">
                  ByabasAI
                </span>
                <h3 className="text-xl font-bold text-white">Join the Intelligence Network</h3>
                <p className="text-xs text-[#c7c4d6]/70">Access your business ledger, student sheets, or family expenses.</p>
              </div>

              {authMethod === 'none' ? (
                <div className="space-y-3 pt-4">
                  {/* Google Sign-up Button */}
                  <button 
                    onClick={() => {
                      setAuthMethod('google');
                      setIsVerifying(true);
                      setTimeout(() => {
                        setIsVerifying(false);
                        setCurrentView('onboarding');
                      }, 2000);
                    }}
                    className="w-full flex items-center justify-center gap-3 bg-white hover:bg-gray-100 text-[#0f131d] py-3 px-4 rounded-xl font-bold text-xs transition-all duration-200"
                  >
                    {/* Google SVG logo */}
                    <svg className="w-4 h-4" viewBox="0 0 24 24">
                      <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v3.9h6.6c-.28 1.5-1.11 2.76-2.39 3.62v3h3.86c2.26-2.09 3.67-5.17 3.67-8.45z" />
                      <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.21v3.1C3.18 21.88 7.31 24 12 24z" />
                      <path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.6H1.21C.44 8.13 0 9.89 0 11.7s.44 3.57 1.21 5.1l4.06-3.11z" />
                      <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.18 2.11 1.21 5.1l4.06 3.11c.95-2.85 3.6-4.96 6.73-4.96z" />
                    </svg>
                    Continue with Google
                  </button>

                  {/* Phone sign-up option button */}
                  <button 
                    onClick={() => setAuthMethod('phone')}
                    className="w-full flex items-center justify-center gap-3 bg-[#313540] hover:bg-[#313540]/80 text-white py-3 px-4 rounded-xl font-bold text-xs transition-all duration-200"
                  >
                    <Smartphone className="w-4 h-4 text-[#c2c1ff]" />
                    Continue with Phone Number
                  </button>
                </div>
              ) : authMethod === 'phone' ? (
                <div className="space-y-4 pt-2 text-left">
                  {!otpSent ? (
                    <div className="space-y-3">
                      <label className="text-[10px] font-mono text-gray-400 uppercase tracking-wider block">Your Mobile Number</label>
                      <div className="flex gap-2">
                        <span className="bg-[#313540] text-gray-400 px-3 py-2.5 rounded-lg text-xs font-mono flex items-center">+91</span>
                        <input 
                          type="tel"
                          value={phoneNumber}
                          onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, ''))}
                          placeholder="9876543210"
                          className="bg-[#171b26] border border-[#ffffff]/10 px-3 py-2.5 rounded-lg text-xs font-mono text-white flex-1 focus:outline-none focus:border-indigo-500"
                        />
                      </div>
                      <button 
                        onClick={() => {
                          if (phoneNumber.length >= 10) {
                            setOtpSent(true);
                          }
                        }}
                        disabled={phoneNumber.length < 10}
                        className={`w-full py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all mt-4 ${
                          phoneNumber.length >= 10 
                            ? 'bg-gradient-to-r from-[#5E5CE6] to-[#BF5AF2] text-white shadow-lg' 
                            : 'bg-[#313540] text-gray-500 cursor-not-allowed'
                        }`}
                      >
                        Request Verification Code
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <label className="text-[10px] font-mono text-gray-400 uppercase tracking-wider block">Enter 6-Digit OTP</label>
                      <input 
                        type="text"
                        maxLength={6}
                        value={otpCode}
                        onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, ''))}
                        placeholder="123456"
                        className="bg-[#171b26] border border-[#ffffff]/10 px-4 py-3 rounded-lg text-center font-mono tracking-[1em] text-lg text-white w-full focus:outline-none focus:border-indigo-500"
                      />
                      <p className="text-[10px] text-[#c2c1ff]/60 text-center italic">OTP code simulated: "123456" is your verification token.</p>
                      <button 
                        onClick={() => {
                          if (otpCode.length === 6) {
                            setIsVerifying(true);
                            setTimeout(() => {
                              setIsVerifying(false);
                              setCurrentView('onboarding');
                            }, 1500);
                          }
                        }}
                        disabled={otpCode.length < 6}
                        className={`w-full py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all mt-4 ${
                          otpCode.length === 6 
                            ? 'bg-gradient-to-r from-[#5E5CE6] to-[#BF5AF2] text-white shadow-lg' 
                            : 'bg-[#313540] text-gray-500 cursor-not-allowed'
                        }`}
                      >
                        Confirm Code & Proceed
                      </button>
                    </div>
                  )}

                  <button 
                    onClick={() => {
                      setAuthMethod('none');
                      setOtpSent(false);
                      setOtpCode('');
                    }}
                    className="text-xs font-semibold text-[#c7c4d6] hover:text-white transition-colors block text-center mx-auto mt-4"
                  >
                    ← Back to selection
                  </button>
                </div>
              ) : null}

              {isVerifying && (
                <div className="pt-2 flex items-center justify-center gap-2 text-xs font-mono text-[#c2c1ff]">
                  <span className="w-2.5 h-2.5 rounded-full border-2 border-[#5e5ce6] border-t-transparent animate-spin"></span>
                  <span>Verifying credentials...</span>
                </div>
              ) }

              <div className="border-t border-[#ffffff]/5 pt-4">
                <button 
                  onClick={() => setCurrentView('landing')}
                  className="text-xs font-mono text-[#c7c4d6]/60 hover:text-white"
                >
                  Skip login (Launch Sandbox Mode) →
                </button>
              </div>

            </div>
          </div>
        )}

        {/* VIEW 3: ONBOARDING SETUP WIZARD */}
        {currentView === 'onboarding' && (
          <div className="flex-grow flex flex-col justify-center max-w-3xl mx-auto px-6 py-12 w-full">
            
            {/* STEP 1: PERSONAL DETAILS PROFILE FORM */}
            {onboardingStep === 1 && (
              <div className="space-y-6 text-left">
                <div className="space-y-2">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#c2c1ff] font-bold">Step 1 of 3: Workspace Owner</span>
                  <h2 className="text-3xl font-extrabold text-white tracking-tight">Let's setup your profile</h2>
                  <p className="text-xs text-[#c7c4d6] leading-relaxed">Tell ByabasAI a few basic details to personalize your conversational logs.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-[#1c1f2a]/60 border border-[#ffffff]/10 p-6 rounded-2xl">
                  <div className="space-y-2">
                    <label className="text-[10px] font-mono text-gray-400 uppercase tracking-wider block">Full Name</label>
                    <input 
                      type="text" 
                      value={profileName}
                      onChange={(e) => setProfileName(e.target.value)}
                      className="w-full bg-[#171b26] border border-[#ffffff]/10 px-3 py-2.5 rounded-lg text-xs font-mono text-white focus:outline-none focus:border-[#5e5ce6]"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-mono text-gray-400 uppercase tracking-wider block">Enterprise / Organization</label>
                    <input 
                      type="text" 
                      value={orgName}
                      onChange={(e) => setOrgName(e.target.value)}
                      placeholder="e.g. Acme Sales"
                      className="w-full bg-[#171b26] border border-[#ffffff]/10 px-3 py-2.5 rounded-lg text-xs font-mono text-white focus:outline-none focus:border-[#5e5ce6]"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-mono text-gray-400 uppercase tracking-wider block">Primary Currency</label>
                    <select 
                      value={currency}
                      onChange={(e) => setCurrency(e.target.value)}
                      className="w-full bg-[#171b26] border border-[#ffffff]/10 px-3 py-2.5 rounded-lg text-xs font-mono text-white focus:outline-none focus:border-[#5e5ce6]"
                    >
                      <option>USD ($)</option>
                      <option>INR (₹)</option>
                      <option>EUR (€)</option>
                      <option>GBP (£)</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-mono text-gray-400 uppercase tracking-wider block">Primary Work Location</label>
                    <input 
                      type="text" 
                      placeholder="e.g. New Delhi, IN"
                      className="w-full bg-[#171b26] border border-[#ffffff]/10 px-3 py-2.5 rounded-lg text-xs font-mono text-white focus:outline-none focus:border-[#5e5ce6]"
                    />
                  </div>
                </div>

                <div className="flex justify-end pt-4">
                  <button 
                    onClick={() => setOnboardingStep(2)}
                    className="bg-gradient-to-r from-[#5E5CE6] to-[#BF5AF2] text-white px-6 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider hover:shadow-lg flex items-center gap-1.5 transition-all"
                  >
                    Next Stage <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 2: MULTI-PURPOSE SELECTION & SUB-FEATURES & DASHBOARD COUNTERS */}
            {onboardingStep === 2 && (
              <div className="space-y-6 text-left">
                <div className="space-y-2">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#c2c1ff] font-bold">Step 2 of 3: Smart Configuration</span>
                  <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">What are you using ByabasAI for?</h2>
                  <p className="text-xs text-[#c7c4d6]">Select multiple options if you run hybrid models (e.g. Study & Business). Toggle specific sub-features below.</p>
                </div>

                {/* Categories Grid Selection */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {useCasesData.map((useCase) => {
                    const isSelected = selectedPurposes.includes(useCase.id);
                    return (
                      <div 
                        key={useCase.id}
                        className={`bg-[#1c1f2a]/90 border rounded-2xl p-5 transition-all relative flex flex-col justify-between ${
                          isSelected ? 'border-[#5e5ce6] ring-1 ring-[#5e5ce6]' : 'border-[#ffffff]/10 hover:border-[#ffffff]/20'
                        }`}
                      >
                        <div className="space-y-3">
                          <div className="flex justify-between items-start">
                            <div className="w-9 h-9 rounded-xl bg-[#313540] flex items-center justify-center text-[#c2c1ff]">
                              {useCase.id === 'Business' ? <Briefcase className="w-5 h-5" /> : 
                               useCase.id === 'Student' ? <GraduationCap className="w-5 h-5" /> :
                               useCase.id === 'Family Expenses' ? <Users className="w-5 h-5" /> : <Grid className="w-5 h-5" />}
                            </div>
                            <input 
                              type="checkbox"
                              checked={isSelected}
                              onChange={() => handlePurposeCheckToggle(useCase.id)}
                              className="w-4 h-4 accent-[#5e5ce6]"
                            />
                          </div>

                          <h3 className="text-sm font-bold text-white">{useCase.name}</h3>
                          <p className="text-[11px] text-[#c7c4d6]/85 leading-relaxed">{useCase.description}</p>
                        </div>

                        {/* Unfold sub-features when checked */}
                        {isSelected && (
                          <div className="mt-4 pt-4 border-t border-[#ffffff]/10 space-y-2.5">
                            <p className="text-[9px] font-mono text-[#c2c1ff] uppercase tracking-wider">Configure Active Features:</p>
                            
                            {useCase.features.map((feat) => {
                              const isFeatEnabled = (featuresState[useCase.id] || []).includes(feat.id);
                              return (
                                <label key={feat.id} className="flex items-start gap-2.5 cursor-pointer p-1.5 rounded hover:bg-[#313540]/30 transition-colors">
                                  <input 
                                    type="checkbox"
                                    checked={isFeatEnabled}
                                    onChange={() => handleFeatureToggle(useCase.id, feat.id)}
                                    className="w-3.5 h-3.5 accent-[#bf5af2] mt-0.5"
                                  />
                                  <div className="text-left">
                                    <span className="text-xs font-semibold text-white block">{feat.name}</span>
                                    <span className="text-[10px] text-[#c7c4d6]/60 block leading-tight">{feat.description}</span>
                                  </div>
                                </label>
                              );
                            })}

                            {useCase.id === 'Custom' && (
                              <div className="mt-3 space-y-2">
                                <label className="text-[9px] font-mono text-gray-400 uppercase tracking-wider block">Custom Template Name</label>
                                <input 
                                  type="text" 
                                  value={customTemplateName}
                                  onChange={(e) => setCustomTemplateName(e.target.value)}
                                  placeholder="e.g. Fitness Hub"
                                  className="w-full bg-[#171b26] border border-[#ffffff]/10 px-2.5 py-1.5 rounded text-xs font-mono text-white focus:outline-none"
                                />
                                <div className="space-y-1.5">
                                  <span className="text-[9px] font-mono text-gray-400 uppercase tracking-wider block">Search / Add Custom Features</span>
                                  <div className="flex gap-1.5">
                                    <input 
                                      type="text" 
                                      value={customSearchQuery}
                                      onChange={(e) => setCustomSearchQuery(e.target.value)}
                                      placeholder="e.g. Gym checklist, Diet ledger"
                                      className="bg-[#171b26] border border-[#ffffff]/10 px-2 py-1 rounded text-xs text-white flex-1 focus:outline-none font-mono"
                                    />
                                    <button 
                                      type="button"
                                      onClick={() => {
                                        if (customSearchQuery.trim()) {
                                          setCustomSearchTags(prev => [...prev, customSearchQuery.trim()]);
                                          setCustomSearchQuery('');
                                        }
                                      }}
                                      className="bg-[#5e5ce6] text-white px-2.5 rounded text-xs"
                                    >
                                      + Add
                                    </button>
                                  </div>
                                  <div className="flex flex-wrap gap-1 mt-1.5">
                                    {customSearchTags.map((tag, idx) => (
                                      <span key={idx} className="bg-[#313540] text-white px-2 py-0.5 rounded text-[9px] font-mono flex items-center gap-1">
                                        {tag}
                                        <X className="w-2.5 h-2.5 text-gray-400 cursor-pointer hover:text-white" onClick={() => setCustomSearchTags(prev => prev.filter(t => t !== tag))} />
                                      </span>
                                    ))}
                                  </div>
                                </div>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Dashboard Counters Configuration Section */}
                {selectedPurposes.length > 0 && (
                  <div className="bg-[#1c1f2a]/60 border border-[#ffffff]/10 p-6 rounded-2xl space-y-4">
                    <h3 className="text-sm font-bold text-white flex items-center gap-1.5">
                      <PlusCircle className="w-4 h-4 text-[#c2c1ff]" /> Set Number of Initial Dashboards
                    </h3>
                    <p className="text-xs text-[#c7c4d6]/80 leading-relaxed">
                      You can log multiple departments, kids' assessment profiles, or business branches. Specify how many dashboards of each selection we should create for you:
                    </p>

                    <div className="space-y-3.5 divide-y divide-[#ffffff]/5">
                      {selectedPurposes.map((pId) => {
                        const name = pId === 'Business' ? 'Business Division' : pId === 'Student' ? 'Academic Course/Student' : pId === 'Family Expenses' ? 'Family Budget' : customTemplateName;
                        return (
                          <div key={pId} className="flex items-center justify-between pt-3 first:pt-0">
                            <div>
                              <p className="text-xs font-bold text-white">{pId} Dashboards</p>
                              <p className="text-[10px] text-[#c7c4d6]/60 font-mono">e.g. {pId === 'Business' ? 'Branch 1, Branch 2' : pId === 'Student' ? 'Child 1 Marks, Child 2 Marks' : 'Household bills'}</p>
                            </div>
                            
                            <div className="flex items-center gap-3">
                              <button 
                                onClick={() => decrementDashboardCount(pId)}
                                className="w-7 h-7 rounded-lg bg-[#313540] text-white font-bold text-xs flex items-center justify-center hover:bg-gray-700"
                              >
                                -
                              </button>
                              <span className="text-xs font-mono font-bold text-white w-5 text-center">{dashboardCounts[pId] || 1}</span>
                              <button 
                                onClick={() => incrementDashboardCount(pId)}
                                className="w-7 h-7 rounded-lg bg-[#313540] text-white font-bold text-xs flex items-center justify-center hover:bg-gray-700"
                              >
                                +
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                <div className="flex justify-between items-center pt-4">
                  <button 
                    onClick={() => setOnboardingStep(1)}
                    className="text-xs font-semibold text-[#c7c4d6] hover:text-white transition-colors"
                  >
                    ← Back to profile
                  </button>

                  <button 
                    onClick={handleOnboardingSubmit}
                    disabled={selectedPurposes.length === 0}
                    className={`px-8 py-3 rounded-xl font-bold text-xs uppercase tracking-wider transition-all ${
                      selectedPurposes.length > 0 
                        ? 'bg-gradient-to-r from-[#5E5CE6] to-[#BF5AF2] text-white shadow-lg shadow-[#5e5ce6]/30' 
                        : 'bg-[#313540] text-gray-500 cursor-not-allowed'
                    }`}
                  >
                    Compile Workspace →
                  </button>
                </div>
              </div>
            )}

            {/* STEP 3: HIGH-FIDELITY SIMULATED LOGGING & SYSTEM ASSEMBLY PROCESS */}
            {onboardingStep === 3 && (
              <div className="space-y-6 text-center py-12">
                <div className="w-16 h-16 bg-gradient-to-tr from-[#5E5CE6] to-[#BF5AF2] rounded-full flex items-center justify-center text-white mx-auto animate-spin shadow-lg mb-4">
                  <Sparkles className="w-7 h-7" />
                </div>
                
                <div>
                  <h3 className="text-xl font-bold text-white mb-1">Assembling Your Conversational OS</h3>
                  <p className="text-xs text-[#c2c1ff] animate-pulse">ByabasAI compiler is establishing active datastores...</p>
                </div>

                {/* Simulated build logger box */}
                <div className="bg-[#171b26] border border-[#ffffff]/10 rounded-2xl p-5 text-left font-mono text-[10px] text-emerald-400 space-y-1.5 h-44 overflow-y-auto custom-scrollbar">
                  <p className="text-[#c7c4d6]/40">&gt; npm run assemble --byabas-os</p>
                  <p>&gt; [byabas-core] initialized verbal mapping algorithms...</p>
                  <p>&gt; [database] seeding multi-dashboard instances in memory...</p>
                  <p>&gt; [features] mounting GST invoice generation modules...</p>
                  <p>&gt; [features] injecting Challan status trackers...</p>
                  <p>&gt; [features] establishing semester GPA matrix calculations...</p>
                  <p>&gt; [nlp] tuning parameters for active conversational model proxy...</p>
                  <p className="text-white font-bold">&gt; SUCCESS: Generated {dashboards.length} highly integrated workspaces.</p>
                  <p className="text-indigo-400">&gt; Redirecting to main working workspace dashboard now...</p>
                </div>
              </div>
            )}

          </div>
        )}

        {/* VIEW 4: MAIN DESKTOP WORKING WORKSPACE DASHBOARD */}
        {currentView === 'dashboard' && (
          <div className="flex-grow flex relative">
            
            {/* Left Sidebar showing list of created dashboards */}
            <aside className="hidden lg:flex flex-col w-[260px] shrink-0 border-r border-[#ffffff]/10 bg-[#171b26]/90 backdrop-blur-md p-4 gap-5">
              
              {/* Brand Header */}
              <div className="flex items-center gap-2 px-2 pb-2 border-b border-[#ffffff]/5">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-[#5E5CE6] to-[#BF5AF2] flex items-center justify-center text-white shrink-0 shadow-md">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <h1 className="text-base font-extrabold text-white leading-none">ByabasAI</h1>
                  <span className="text-[9px] font-mono text-[#c2c1ff] uppercase tracking-wider block mt-0.5">Dual-Ledger OS</span>
                </div>
              </div>

              {/* Dynamic Dashboards Selection Navigation */}
              <div className="flex-grow flex flex-col justify-between overflow-y-auto custom-scrollbar">
                
                <div className="space-y-4">
                  
                  {/* Category Sections */}
                  {['Business', 'Student', 'Family Expenses', 'Custom'].map((cat) => {
                    const filtered = dashboards.filter(d => d.useCaseType === cat);
                    if (filtered.length === 0) return null;

                    return (
                      <div key={cat} className="space-y-1">
                        <div className="flex items-center justify-between px-2 mb-1">
                          <span className="text-[9px] font-mono font-bold uppercase tracking-wider text-gray-500">
                            {cat === 'Business' ? 'Business Portals' : cat === 'Student' ? 'Academic portals' : cat === 'Family Expenses' ? 'Domestic budgets' : 'Custom Templates'}
                          </span>
                          <button 
                            onClick={() => handleAddNewDashboard(cat as any)}
                            title={`Create new ${cat} dashboard`}
                            className="text-gray-500 hover:text-white"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div className="space-y-0.5">
                          {filtered.map((dash) => {
                            const isActive = dash.id === activeDashboardId;
                            return (
                              <button
                                key={dash.id}
                                onClick={() => setActiveDashboardId(dash.id)}
                                className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-left transition-all text-xs font-mono ${
                                  isActive 
                                    ? 'bg-[#5856d6]/20 text-[#adc6ff] border-l-2 border-[#5E5CE6]' 
                                    : 'text-[#c7c4d6] hover:bg-[#313540]/35 hover:text-white'
                                }`}
                              >
                                {cat === 'Business' ? <Briefcase className="w-3.5 h-3.5" /> : 
                                 cat === 'Student' ? <GraduationCap className="w-3.5 h-3.5" /> :
                                 cat === 'Family Expenses' ? <Users className="w-3.5 h-3.5" /> : <Grid className="w-3.5 h-3.5" />}
                                <span className="truncate flex-1">{dash.name}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Create Dashboard Quick Action in Sidebar */}
                <div className="pt-4 border-t border-[#ffffff]/5">
                  <div className="grid grid-cols-2 gap-1.5 p-1 bg-[#1c1f2a] rounded-xl border border-[#ffffff]/10">
                    <button 
                      onClick={() => handleAddNewDashboard('Business')}
                      className="py-1 px-2 rounded-lg text-[10px] font-mono font-semibold bg-[#313540]/60 hover:bg-[#313540] text-white"
                    >
                      + Business
                    </button>
                    <button 
                      onClick={() => handleAddNewDashboard('Student')}
                      className="py-1 px-2 rounded-lg text-[10px] font-mono font-semibold bg-[#313540]/60 hover:bg-[#313540] text-white"
                    >
                      + Student
                    </button>
                  </div>
                </div>

              </div>

              {/* Sidebar bottom Profile Card */}
              <div className="pt-3 border-t border-[#ffffff]/5 flex flex-col gap-2">
                <div className="p-2.5 bg-[#1c1f2a] border border-[#ffffff]/10 rounded-xl flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-[#5856d6] text-white font-extrabold text-xs flex items-center justify-center shrink-0">
                    {profileName.substring(0, 2).toUpperCase()}
                  </div>
                  <div className="flex-1 min-w-0 text-left">
                    <p className="text-xs font-bold text-white truncate leading-none">{profileName}</p>
                    <p className="text-[9px] text-[#c2c1ff] truncate mt-1">Active Sync Active</p>
                  </div>
                  <button 
                    onClick={() => setCurrentView('landing')}
                    className="p-1 hover:bg-[#313540] rounded text-gray-400 hover:text-white shrink-0"
                    title="Log Out"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

            </aside>

            {/* Main Workspace content panel */}
            <main className="flex-1 flex flex-col min-w-0 bg-[#0f131d]">
              
              {/* Sticky top content header */}
              <header className="sticky top-0 z-10 bg-[#0f131d]/85 backdrop-blur-md px-6 py-4 flex items-center justify-between border-b border-[#ffffff]/5">
                <div className="text-left">
                  <div className="flex items-center gap-1.5 text-[9px] font-mono text-[#c7c4d6]/60 uppercase tracking-widest mb-0.5">
                    <span>Dashboards</span>
                    <ChevronRight className="w-3 h-3 text-[#c7c4d6]/40" />
                    <span className="text-[#c2c1ff]">{activeDashboard.useCaseType}</span>
                  </div>
                  <h2 className="text-xl font-black text-white tracking-tight">{activeDashboard.name}</h2>
                </div>

                <div className="flex items-center gap-2.5">
                  <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full flex items-center gap-1">
                    <Check className="w-3.5 h-3.5" /> Ledger Synchronized
                  </span>
                </div>
              </header>

              {/* Scrollable Work area containing metrics, charts, widgets, tables */}
              <div className="flex-1 p-6 space-y-6 overflow-y-auto max-w-6xl mx-auto w-full custom-scrollbar pb-32">
                
                {/* 1. Dynamic Metric Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {activeDashboard.metrics.map((metric, index) => (
                    <div 
                      key={index} 
                      className="bg-[#1c1f2a]/60 border border-[#ffffff]/10 p-5 rounded-2xl relative overflow-hidden group hover:border-[#5856d6]/30 transition-all duration-300 text-left"
                    >
                      <p className="text-[10px] font-mono text-[#c7c4d6]/60 uppercase tracking-widest mb-1">{metric.label}</p>
                      <h3 className="text-lg md:text-xl font-bold font-mono text-white leading-tight">{metric.value}</h3>
                      {metric.growth && (
                        <p className={`text-[10px] font-semibold mt-1.5 flex items-center gap-0.5 ${metric.isPositive ? 'text-green-400' : 'text-amber-400'}`}>
                          {metric.isPositive ? '↑' : '↓'} {metric.growth}
                        </p>
                      )}
                    </div>
                  ))}
                </div>

                {/* 2. Visual Charts Container */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  
                  {/* Performance Chart Column */}
                  <div className="lg:col-span-2 bg-[#1c1f2a]/60 border border-[#ffffff]/10 p-5 rounded-2xl flex flex-col justify-between text-left">
                    <div className="flex justify-between items-center mb-4">
                      <div>
                        <h4 className="text-sm font-bold text-white">{activeDashboard.chartTitle}</h4>
                        <p className="text-[11px] text-[#c7c4d6]/70 mt-0.5">Real-time mapping statistics</p>
                      </div>

                      <div className="flex bg-[#313540]/60 p-0.5 rounded-lg">
                        <button onClick={() => setTimeframe('daily')} className={`px-2.5 py-1 text-[9px] font-bold rounded-md transition-all ${timeframe === 'daily' ? 'bg-[#1c1f2a] text-white' : 'text-gray-400 hover:text-white'}`}>Daily</button>
                        <button onClick={() => setTimeframe('weekly')} className={`px-2.5 py-1 text-[9px] font-bold rounded-md transition-all ${timeframe === 'weekly' ? 'bg-[#1c1f2a] text-white' : 'text-gray-400 hover:text-white'}`}>Weekly</button>
                      </div>
                    </div>

                    {/* Chart Canvas Rendering (SVG-based beautifully responsive charts) */}
                    <div className="h-44 flex items-end justify-between gap-2.5 px-1 pt-4 relative">
                      <div className="absolute top-0 left-0 w-full h-[1px] bg-[#ffffff]/5"></div>
                      <div className="absolute top-1/2 left-0 w-full h-[1px] bg-[#ffffff]/5"></div>
                      
                      {activeDashboard.chartData.map((val, idx) => {
                        const pct = timeframe === 'daily' ? val.value : Math.min(100, val.value * 1.2);
                        return (
                          <div key={idx} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end group cursor-pointer">
                            <div 
                              className="w-full bg-gradient-to-t from-[#5856d6]/30 to-[#BF5AF2]/50 hover:to-[#c2c1ff] rounded-t-md relative transition-all duration-300"
                              style={{ height: `${pct}%` }}
                            >
                              {/* Custom Hover label */}
                              <div className="absolute -top-7 left-1/2 -translate-x-1/2 bg-[#1c1f2a] border border-[#ffffff]/15 px-1.5 py-0.5 rounded text-[9px] font-mono text-white opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
                                {pct.toFixed(0)} units
                              </div>
                            </div>
                            <span className="text-[9px] font-mono text-[#c7c4d6]/40 uppercase">{val.label}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Feature Interactive Controls Widget Column */}
                  <div className="bg-[#1c1f2a]/60 border border-[#ffffff]/10 p-5 rounded-2xl flex flex-col justify-between text-left">
                    <div>
                      <h4 className="text-sm font-bold text-white mb-1">Active Modules Workspace</h4>
                      <p className="text-[11px] text-[#c7c4d6]/70 mb-4">Click and update ledger records instantly</p>
                    </div>

                    <div className="flex-grow flex flex-col justify-center">
                      
                      {/* Interactive GST Invoicing panel */}
                      {activeDashboard.useCaseType === 'Business' && activeDashboard.features.includes('gst_invoice') && (
                        <form onSubmit={handleAddInvoice} className="space-y-3">
                          <p className="text-[10px] font-mono text-[#c2c1ff] uppercase tracking-wider">Issue GST Invoice</p>
                          <input 
                            type="text" 
                            required
                            value={invoiceClient}
                            onChange={(e) => setInvoiceClient(e.target.value)}
                            placeholder="Client / Customer Name"
                            className="w-full bg-[#171b26] border border-[#ffffff]/10 px-3 py-2 rounded text-xs text-white placeholder-gray-500 focus:outline-none focus:border-[#5e5ce6]"
                          />
                          <div className="grid grid-cols-2 gap-2">
                            <input 
                              type="number" 
                              required
                              value={invoiceAmount}
                              onChange={(e) => setInvoiceAmount(e.target.value)}
                              placeholder="Amount (₹)"
                              className="w-full bg-[#171b26] border border-[#ffffff]/10 px-3 py-2 rounded text-xs text-white placeholder-gray-500 focus:outline-none focus:border-[#5e5ce6]"
                            />
                            <select 
                              value={invoiceStatus}
                              onChange={(e) => setInvoiceStatus(e.target.value as any)}
                              className="w-full bg-[#171b26] border border-[#ffffff]/10 px-3 py-2 rounded text-xs text-white focus:outline-none"
                            >
                              <option value="Completed">Paid</option>
                              <option value="Pending">Pending</option>
                            </select>
                          </div>
                          <button type="submit" className="w-full py-2 bg-[#5e5ce6] text-white rounded font-bold text-[11px] uppercase tracking-wider hover:opacity-95 transition-all">
                            Issue Bill Ledger
                          </button>
                        </form>
                      )}

                      {/* Interactive Marks Logging panel */}
                      {activeDashboard.useCaseType === 'Student' && activeDashboard.features.includes('logging_marks') && (
                        <form onSubmit={handleAddGrade} className="space-y-3">
                          <p className="text-[10px] font-mono text-[#c2c1ff] uppercase tracking-wider">Log Assessment Scores</p>
                          <input 
                            type="text" 
                            required
                            value={gradeSubject}
                            onChange={(e) => setGradeSubject(e.target.value)}
                            placeholder="Subject Name (e.g. Calculus)"
                            className="w-full bg-[#171b26] border border-[#ffffff]/10 px-3 py-2 rounded text-xs text-white placeholder-gray-500 focus:outline-none focus:border-[#5e5ce6]"
                          />
                          <div className="grid grid-cols-2 gap-2">
                            <input 
                              type="number" 
                              required
                              value={gradeAmount}
                              onChange={(e) => setGradeAmount(e.target.value)}
                              placeholder="Marks (0-100)"
                              className="w-full bg-[#171b26] border border-[#ffffff]/10 px-3 py-2 rounded text-xs text-white placeholder-gray-500 focus:outline-none focus:border-[#5e5ce6]"
                            />
                            <select 
                              value={gradeType}
                              onChange={(e) => setGradeType(e.target.value)}
                              className="w-full bg-[#171b26] border border-[#ffffff]/10 px-3 py-2 rounded text-xs text-white focus:outline-none"
                            >
                              <option>Assignment</option>
                              <option>Midterm Exam</option>
                              <option>Final Project</option>
                            </select>
                          </div>
                          <button type="submit" className="w-full py-2 bg-[#5e5ce6] text-white rounded font-bold text-[11px] uppercase tracking-wider hover:opacity-95 transition-all">
                            Record Assessment
                          </button>
                        </form>
                      )}

                      {/* Interactive Grocery Checklist panel */}
                      {activeDashboard.useCaseType === 'Family Expenses' && activeDashboard.features.includes('grocery_checklist') && (
                        <div className="space-y-3">
                          <p className="text-[10px] font-mono text-[#c2c1ff] uppercase tracking-wider">Smart Grocery Checklist</p>
                          <div className="h-24 overflow-y-auto custom-scrollbar space-y-1 bg-[#171b26]/50 p-2 rounded border border-[#ffffff]/5">
                            {groceryItemsList.map((item, idx) => {
                              const isDone = completedGroceries.includes(item);
                              return (
                                <div key={idx} className="flex items-center gap-2 justify-between">
                                  <label className="flex items-center gap-2 text-[11px] text-white cursor-pointer select-none">
                                    <input 
                                      type="checkbox" 
                                      checked={isDone}
                                      onChange={() => toggleGroceryComplete(item)}
                                      className="accent-[#5e5ce6] w-3 h-3"
                                    />
                                    <span className={isDone ? 'line-through text-gray-500' : ''}>{item}</span>
                                  </label>
                                  <button onClick={() => setGroceryItemsList(prev => prev.filter(g => g !== item))} className="text-gray-600 hover:text-red-400">
                                    <Trash2 className="w-3 h-3" />
                                  </button>
                                </div>
                              );
                            })}
                          </div>
                          <form onSubmit={handleAddGrocery} className="flex gap-1.5">
                            <input 
                              type="text" 
                              required
                              value={newGroceryItem}
                              onChange={(e) => setNewGroceryItem(e.target.value)}
                              placeholder="Add item..."
                              className="bg-[#171b26] border border-[#ffffff]/10 px-2 py-1.5 rounded text-xs text-white placeholder-gray-500 focus:outline-none flex-1"
                            />
                            <button type="submit" className="bg-[#5e5ce6] text-white px-3 rounded text-xs">+</button>
                          </form>
                        </div>
                      )}

                      {/* Custom Fallback template logging widget */}
                      {activeDashboard.useCaseType === 'Custom' && (
                        <div className="space-y-3">
                          <p className="text-[10px] font-mono text-[#c2c1ff] uppercase tracking-wider">{customTemplateName} Logs</p>
                          <div className="space-y-2">
                            {customSearchTags.map((tag, idx) => (
                              <div key={idx} className="flex items-center justify-between bg-[#171b26] p-2 rounded border border-[#ffffff]/5 text-xs text-white">
                                <span className="font-semibold">{tag}</span>
                                <button 
                                  onClick={() => {
                                    setChatMessages(prev => [...prev, { sender: 'ai', text: `Logged new data entry point for metric group: ${tag} under template.`, time: 'Just now' }]);
                                  }}
                                  className="text-[10px] bg-[#313540] hover:bg-[#5e5ce6] px-2 py-0.5 rounded text-[#c2c1ff] hover:text-white"
                                >
                                  Log Entry
                                </button>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {activeDashboard.features.length === 0 && (
                        <p className="text-xs text-gray-500 italic text-center">No active feature panels mounted. Configure in Onboarding setup.</p>
                      )}

                    </div>
                  </div>
                </div>

                {/* 3. Dynamic Ledger Log Table */}
                <div className="bg-[#1c1f2a]/60 border border-[#ffffff]/10 rounded-2xl overflow-hidden text-left">
                  <div className="p-5 border-b border-[#ffffff]/5 flex justify-between items-center">
                    <div>
                      <h4 className="text-sm font-bold text-white">{activeDashboard.tableTitle}</h4>
                      <p className="text-[11px] text-[#c7c4d6]/70 mt-0.5">Database audit register</p>
                    </div>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead className="bg-[#0f131d]/30 text-[9px] font-mono uppercase tracking-wider text-gray-500 border-b border-[#ffffff]/5">
                        <tr>
                          {activeDashboard.tableHeaders.map((header, idx) => (
                            <th key={idx} className="px-5 py-3">{header}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#ffffff]/5 text-[#c7c4d6] font-mono">
                        {activeDashboard.tableData.map((row, idx) => (
                          <tr key={idx} className="hover:bg-[#313540]/10 transition-colors">
                            <td className="px-5 py-3.5 text-white font-bold">{row.name}</td>
                            <td className="px-5 py-3.5 text-gray-400">{row.type}</td>
                            <td className="px-5 py-3.5 text-gray-500">{row.date}</td>
                            <td className="px-5 py-3.5">
                              <span className={`px-2 py-0.5 rounded text-[9px] ${
                                row.status === 'Completed' ? 'bg-green-500/10 text-green-400' : 'bg-amber-500/10 text-amber-400'
                              }`}>{row.status}</span>
                            </td>
                            <td className={`px-5 py-3.5 text-right font-bold ${row.amount > 0 ? 'text-green-400' : 'text-white'}`}>
                              {activeDashboard.useCaseType === 'Student' ? `${row.amount}%` : row.amount > 0 ? `+${row.amount.toLocaleString()}` : row.amount.toLocaleString()}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

              </div>

              {/* BOTTOM VOICE ASSISTANT BAR FOOTER */}
              <div className="p-4 border-t border-[#ffffff]/5 bg-[#171b26]/90 backdrop-blur-md sticky bottom-0 z-20 flex flex-col gap-3">
                
                {/* Active Chat Conversation Feed Display (if messages exist) */}
                {chatMessages.length > 0 && (
                  <div className="max-h-40 overflow-y-auto px-4 space-y-3.5 custom-scrollbar text-left border-b border-[#ffffff]/5 pb-3">
                    {chatMessages.slice(-4).map((msg, idx) => (
                      <div key={idx} className={`flex gap-3 max-w-2xl ${msg.sender === 'user' ? 'ml-auto flex-row-reverse' : ''}`}>
                        <div className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 text-white text-[10px] font-bold ${
                          msg.sender === 'ai' ? 'bg-gradient-to-tr from-[#5E5CE6] to-[#BF5AF2]' : 'bg-[#313540]'
                        }`}>
                          {msg.sender === 'ai' ? <Sparkles className="w-3.5 h-3.5" /> : 'ME'}
                        </div>
                        <div className={`p-2.5 rounded-2xl text-[11px] leading-relaxed ${
                          msg.sender === 'ai' ? 'bg-[#1c1f2a] border border-[#ffffff]/5 text-gray-200' : 'bg-[#5e5ce6] text-white'
                        }`}>
                          {msg.text}
                        </div>
                      </div>
                    ))}
                    {isAiLoading && (
                      <div className="flex gap-3">
                        <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-[#5E5CE6] to-[#BF5AF2] flex items-center justify-center text-white animate-spin">
                          <Sparkles className="w-3.5 h-3.5" />
                        </div>
                        <div className="p-2.5 bg-[#1c1f2a] border border-[#ffffff]/5 rounded-2xl text-[10px] text-gray-400 animate-pulse">
                          Querying central ByabasAI core...
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Horizontal input form bar with voice trigger */}
                <form onSubmit={handleSendMessage} className="relative max-w-3xl mx-auto w-full group">
                  <div className="absolute -inset-1 bg-gradient-to-r from-[#5E5CE6] to-[#BF5AF2] rounded-full blur opacity-15 group-hover:opacity-25 transition duration-500"></div>
                  
                  <div className="relative flex items-center gap-3 bg-[#1c1f2a] border border-[#ffffff]/10 px-4 py-2.5 rounded-full">
                    {/* Glass-shaded Voice trigger mic button */}
                    <button 
                      type="button"
                      onClick={triggerVoiceActivation}
                      className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#5E5CE6] to-[#BF5AF2] text-white flex items-center justify-center shrink-0 hover:scale-105 active:scale-95 transition-transform"
                    >
                      <Mic className="w-4 h-4" />
                    </button>

                    <input 
                      type="text" 
                      value={chatInput}
                      onChange={(e) => setChatInput(e.target.value)}
                      placeholder={`Ask ByabasAI about your "${activeDashboard.name}" portal statistics...`}
                      className="bg-transparent border-none text-white focus:outline-none focus:ring-0 flex-1 placeholder-gray-500 text-xs font-mono"
                    />

                    <div className="w-[1px] h-4 bg-[#ffffff]/10"></div>

                    <button type="submit" className="text-[#c2c1ff] hover:text-white p-1">
                      <Send className="w-4 h-4" />
                    </button>
                  </div>
                </form>

              </div>

            </main>
          </div>
        )}

        {/* VIEW 5: MOBILE APP PREVIEW FRAME */}
        {currentView === 'mobile-insights' && (
          <div className="flex-grow flex items-center justify-center p-4 py-8">
            <div className="w-full max-w-[350px] h-[720px] bg-[#0f131d] rounded-[36px] border-[8px] border-[#1c1f2a] shadow-2xl relative overflow-hidden flex flex-col">
              
              {/* Notch top bezel spacer */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-28 h-4 bg-[#1c1f2a] rounded-b-xl z-50"></div>

              {/* Mobile Header */}
              <header className="sticky top-0 bg-[#171b26]/80 backdrop-blur border-b border-[#ffffff]/5 h-12 flex items-center justify-between px-4 pt-3 shrink-0">
                <span className="text-xs font-black tracking-tight bg-gradient-to-r from-[#5E5CE6] to-[#BF5AF2] bg-clip-text text-transparent">ByabasAI</span>
                <span className="text-[9px] font-mono bg-[#313540] px-2 py-0.5 rounded-full text-white">{activeDashboard.name}</span>
              </header>

              {/* Mobile scroll content area */}
              <div className="flex-grow overflow-y-auto px-4 py-4 space-y-4 custom-scrollbar pb-20">
                <div className="bg-gradient-to-br from-[#1c1f2a] to-[#262a35] p-4 rounded-xl border border-[#ffffff]/10 text-left relative overflow-hidden">
                  <p className="text-[8px] font-mono text-[#c2c1ff] tracking-widest uppercase mb-0.5">Mobile Insight Core</p>
                  <h4 className="text-xs font-bold text-white mb-1">Ledger Balance Health</h4>
                  <p className="text-[10px] text-[#c7c4d6]/80 leading-normal">ByabasAI ledger synchronizer verified 0 anomalies across all configured portals.</p>
                </div>

                <div className="space-y-2.5">
                  <h5 className="text-[9px] font-mono text-gray-500 uppercase tracking-widest text-left">Key Portals</h5>
                  <div className="space-y-1.5">
                    {dashboards.map((d) => (
                      <button 
                        key={d.id}
                        onClick={() => setActiveDashboardId(d.id)}
                        className={`w-full p-3 rounded-xl text-left border flex items-center justify-between transition-all ${
                          d.id === activeDashboardId 
                            ? 'bg-[#5856d6]/10 border-[#5e5ce6] text-white font-bold' 
                            : 'bg-[#1c1f2a]/50 border-transparent text-gray-400'
                        }`}
                      >
                        <span className="text-xs font-mono truncate">{d.name}</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom mic trigger navigation bar */}
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 w-[90%] bg-[#171b26]/95 border border-[#ffffff]/10 rounded-full px-4 py-2 flex justify-between items-center z-40">
                <span className="text-[9px] font-mono text-gray-400">Ask Assistant</span>
                <button 
                  onClick={triggerVoiceActivation}
                  className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#5E5CE6] to-[#BF5AF2] text-white flex items-center justify-center shadow-lg"
                >
                  <Mic className="w-5 h-5" />
                </button>
                <span className="text-[9px] font-mono text-[#c2c1ff] font-bold">Sync</span>
              </div>

            </div>
          </div>
        )}

      </div>

      {/* FLOATING SHADED SMALL GLASS VOICE TRANSPILER OVERLAY */}
      {voiceActive && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[200] flex items-center justify-center p-6">
          <div className="bg-[#1c1f2a]/95 border border-[#5856d6]/30 p-8 rounded-[32px] w-full max-w-sm text-center space-y-5 shadow-2xl relative">
            <button 
              onClick={() => setVoiceActive(false)}
              className="absolute top-4 right-4 p-1.5 text-gray-400 hover:text-white hover:bg-[#313540] rounded-full"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="w-16 h-16 bg-gradient-to-tr from-[#5E5CE6] to-[#BF5AF2] rounded-full flex items-center justify-center text-white mx-auto shadow-lg animate-pulse">
              <Mic className="w-6 h-6" />
            </div>

            <div>
              <h4 className="text-base font-bold text-white mb-1">{voiceVisualizer ? 'Listening to voice...' : 'Processing transcript'}</h4>
              <p className="text-xs text-[#c2c1ff] font-mono italic px-2">"{voiceText}"</p>
            </div>

            {/* Simulating live wave heights */}
            <div className="flex gap-1 justify-center items-center h-8">
              <span className="w-1 h-3 bg-[#5e5ce6] rounded-full animate-pulse" style={{ animationDelay: '0.1s' }}></span>
              <span className="w-1 h-6 bg-[#bf5af2] rounded-full animate-pulse" style={{ animationDelay: '0.3s' }}></span>
              <span className="w-1 h-8 bg-[#5e5ce6] rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></span>
              <span className="w-1 h-5 bg-[#bf5af2] rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></span>
              <span className="w-1 h-2 bg-[#5e5ce6] rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></span>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
