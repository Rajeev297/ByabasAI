export interface Testimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
  rating: number;
  avatar: string;
}

export interface Feature {
  id: string;
  name: string;
  description: string;
  enabled: boolean;
}

export interface UseCaseConfig {
  id: string;
  name: string;
  description: string;
  icon: string;
  features: Feature[];
}

export interface Dashboard {
  id: string;
  name: string;
  useCaseType: 'Business' | 'Student' | 'Family Expenses' | 'Custom';
  features: string[]; // enabled features IDs
  metrics: {
    label: string;
    value: string;
    growth?: string;
    isPositive?: boolean;
    type: 'currency' | 'number' | 'percentage' | 'text';
  }[];
  chartTitle: string;
  chartType: 'bar' | 'line' | 'pie';
  chartData: { label: string; value: number; secondaryValue?: number }[];
  tableTitle: string;
  tableHeaders: string[];
  tableData: any[];
  // Feature-specific states
  customTemplateName?: string;
  logs: any[];
}

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Anjali Sharma',
    role: 'Founder, Krafty Bites',
    quote: 'ByabasAI changed how I run my home bakery. I can manage corporate catering orders and register GST challans by just telling my phone what I sold.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=120&auto=format&fit=crop'
  },
  {
    id: '2',
    name: 'Rohan Mehta',
    role: 'Computer Science Student',
    quote: 'Between classes, homework, and coding, my schedule is chaotic. ByabasAI logs my study hours and keeps track of my exam grades automatically via voice.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=120&auto=format&fit=crop'
  },
  {
    id: '3',
    name: 'The Alvarez Family',
    role: 'Family Budget Coordinators',
    quote: 'We use the shared family expense template. We just call out utility bill amounts and grocery receipts, and the database handles the rest.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=120&auto=format&fit=crop'
  }
];

export const useCasesData: UseCaseConfig[] = [
  {
    id: 'Business',
    name: 'Business Workspace',
    description: 'Enterprise scaling, GST invoice generator, team payroll, and profit-loss ledgers.',
    icon: 'Briefcase',
    features: [
      { id: 'challan_tracking', name: 'Challan Tracking', description: 'Monitor delivery challans and log transportation status.', enabled: true },
      { id: 'gst_invoice', name: 'GST Invoice Generator', description: 'Instantly generate compliant invoices with automated calculations.', enabled: true },
      { id: 'payroll_mgmt', name: 'Payroll & Salary Management', description: 'Maintain employee hours and issue payslips.', enabled: true },
      { id: 'profit_loss', name: 'Profit & Loss Ledger', description: 'Automatic accounting mapping of revenues vs expenses.', enabled: true },
      { id: 'inventory_control', name: 'Inventory Ledger', description: 'Track items, stock warnings, and supply chains.', enabled: false }
    ]
  },
  {
    id: 'Student',
    name: 'Student Academic Portal',
    description: 'Course organizers, performance logs, class grades, and voice-assisted notes summaries.',
    icon: 'GraduationCap',
    features: [
      { id: 'student_analytics', name: 'Grade Performance Analytics', description: 'Statistical graphs of your GPA and subject-wise trends.', enabled: true },
      { id: 'monthly_exp', name: 'Academic Monthly Expenditure', description: 'Budget controls for books, tuition, and board.', enabled: true },
      { id: 'logging_marks', name: 'Exam Marks Ledger', description: 'Log assessments, assignments, and calculate cumulative grades.', enabled: true },
      { id: 'study_scheduler', name: 'Study Hour Planner', description: 'Track study sessions and compare against targets.', enabled: false }
    ]
  },
  {
    id: 'Family Expenses',
    name: 'Family Budget & Domestic Log',
    description: 'Shared domestic budgets, savings portfolios, and dynamic utility bill calendars.',
    icon: 'Users',
    features: [
      { id: 'shared_budget', name: 'Shared Household Budgeting', description: 'Coordinated expense logs with category-wise caps.', enabled: true },
      { id: 'investment_ledger', name: 'Investment Ledger', description: 'Track mutual funds, savings goals, and family assets.', enabled: false },
      { id: 'utility_mgr', name: 'Utility Bills Tracker', description: 'Schedules and reminders for power, internet, and rents.', enabled: true },
      { id: 'grocery_checklist', name: 'Smart Grocery Checklist', description: 'Interactive shopping list with shared log updates.', enabled: true }
    ]
  },
  {
    id: 'Custom',
    name: 'Custom Template Workspace',
    description: 'Build your own metrics, search hybrid modules, and shape personalized tracking structures.',
    icon: 'Grid',
    features: [
      { id: 'custom_search', name: 'Smart Custom Query Engine', description: 'Natural search through arbitrary parameters.', enabled: true },
      { id: 'custom_logger', name: 'Generic Key-Value Log', description: 'Log numerical records or text details with dynamic labels.', enabled: true }
    ]
  }
];

export const defaultDashboards: Dashboard[] = [
  {
    id: 'dash_abc_traders',
    name: 'ABC Traders',
    useCaseType: 'Business',
    features: ['challan_tracking', 'gst_invoice', 'payroll_mgmt', 'profit_loss'],
    metrics: [
      { label: 'Total Revenue', value: '$128,430.00', growth: '+12.5%', isPositive: true, type: 'currency' },
      { label: 'Net Profit', value: '$42,912.50', growth: '+8.2%', isPositive: true, type: 'currency' },
      { label: 'Total Expenses', value: '$85,517.50', growth: '+4.1%', isPositive: false, type: 'currency' },
      { label: 'Active Invoices', value: '18 Pending', growth: '4 Overdue', isPositive: false, type: 'text' }
    ],
    chartTitle: 'Monthly Sales Revenue Performance',
    chartType: 'bar',
    chartData: [
      { label: 'Jan', value: 45 },
      { label: 'Feb', value: 60 },
      { label: 'Mar', value: 48 },
      { label: 'Apr', value: 80 },
      { label: 'May', value: 95 },
      { label: 'Jun', value: 110 }
    ],
    tableTitle: 'Active Delivery Challans & GST Invoices',
    tableHeaders: ['Source / Client', 'Type', 'Date', 'Status', 'Amount'],
    tableData: [
      { id: 'inv-1', name: 'Amazon Web Services', type: 'Infrastructure Fee', date: 'Jul 15, 2026', status: 'Completed', amount: -1240.00 },
      { id: 'inv-2', name: 'Stripe Payout', type: 'Sales Revenue', date: 'Jul 14, 2026', status: 'Completed', amount: 8450.00 },
      { id: 'inv-3', name: 'Global Logistics Corp', type: 'Challan #894A', date: 'Jul 12, 2026', status: 'Pending', amount: -410.00 },
      { id: 'inv-4', name: 'Acme Sales', type: 'GST Invoice #1042', date: 'Jul 10, 2026', status: 'Completed', amount: 3100.00 }
    ],
    logs: [
      { id: 'l1', date: '2026-07-15', description: 'Generated GST Invoice for Acme Sales', value: '₹2,50,000' },
      { id: 'l2', date: '2026-07-14', description: 'Disbursed Monthly Team Payroll', value: '₹1,80,000' }
    ]
  },
  {
    id: 'dash_student_academic',
    name: 'CS Final Year Portal',
    useCaseType: 'Student',
    features: ['student_analytics', 'monthly_exp', 'logging_marks'],
    metrics: [
      { label: 'Cumulative GPA', value: '3.82 / 4.0', growth: '+0.04 grade', isPositive: true, type: 'percentage' },
      { label: 'Study Sessions', value: '42.5 hrs', growth: '+5 hrs', isPositive: true, type: 'number' },
      { label: 'Academic Budget Spent', value: '$120.40', growth: '$30 left', isPositive: true, type: 'currency' },
      { label: 'Assignments Pending', value: '2 Overdue', growth: '3 Completed', isPositive: false, type: 'text' }
    ],
    chartTitle: 'Weekly Study Hours vs Target',
    chartType: 'line',
    chartData: [
      { label: 'Mon', value: 4, secondaryValue: 5 },
      { label: 'Tue', value: 6, secondaryValue: 5 },
      { label: 'Wed', value: 5, secondaryValue: 5 },
      { label: 'Thu', value: 7, secondaryValue: 5 },
      { label: 'Fri', value: 3, secondaryValue: 5 },
      { label: 'Sat', value: 8, secondaryValue: 8 },
      { label: 'Sun', value: 9, secondaryValue: 8 }
    ],
    tableTitle: 'Semester Assessment & Grade Tracker',
    tableHeaders: ['Subject / Course', 'Assessment Type', 'Date', 'Grade Achieved', 'Weight'],
    tableData: [
      { id: 'cls-1', name: 'Distributed Systems', type: 'Midterm Exam', date: 'Jul 14, 2026', status: 'Completed', amount: 92 },
      { id: 'cls-2', name: 'Artificial Intelligence', type: 'Lab Notebook', date: 'Jul 12, 2026', status: 'Completed', amount: 88 },
      { id: 'cls-3', name: 'Database Management', type: 'Term Project', date: 'Jul 18, 2026', status: 'Pending', amount: 95 },
      { id: 'cls-4', name: 'Product Engineering', type: 'System Audit', date: 'Jul 10, 2026', status: 'Completed', amount: 90 }
    ],
    logs: [
      { id: 's1', date: '2026-07-14', description: 'Logged Midterm Exam marks for Distributed Systems', value: '92/100' },
      { id: 's2', date: '2026-07-11', description: 'Study Session: Machine Learning Algorithms', value: '3.5 hrs' }
    ]
  },
  {
    id: 'dash_family_expenses',
    name: 'Sunset Heights Household',
    useCaseType: 'Family Expenses',
    features: ['shared_budget', 'utility_mgr', 'grocery_checklist'],
    metrics: [
      { label: 'Monthly Budget Caps', value: '$3,200.00', growth: '$1,350 left', isPositive: true, type: 'currency' },
      { label: 'Total Spent', value: '$1,850.20', growth: '45% used', isPositive: true, type: 'currency' },
      { label: 'Unpaid Utility Bills', value: '2 Pending', growth: 'Rent Due in 5d', isPositive: false, type: 'text' },
      { label: 'Grocery Checklist Items', value: '14 Active', growth: '5 Purchased', isPositive: true, type: 'number' }
    ],
    chartTitle: 'Domestic Expenditure Distribution',
    chartType: 'pie',
    chartData: [
      { label: 'Rent', value: 40 },
      { label: 'Groceries', value: 25 },
      { label: 'Utilities', value: 15 },
      { label: 'Transit', value: 10 },
      { label: 'Leisure', value: 10 }
    ],
    tableTitle: 'Household Bill Calendar & Shared Ledger',
    tableHeaders: ['Payee / Expense', 'Category', 'Due Date', 'Payment Status', 'Amount'],
    tableData: [
      { id: 'fam-1', name: 'Metropolitan Power Co', type: 'Utilities Bill', date: 'Jul 24, 2026', status: 'Pending', amount: -145.00 },
      { id: 'fam-2', name: 'Sunset Supermarket', type: 'Groceries Check', date: 'Jul 16, 2026', status: 'Completed', amount: -212.40 },
      { id: 'fam-3', name: 'High-Speed Fiber Net', type: 'Internet Bill', date: 'Jul 19, 2026', status: 'Pending', amount: -65.00 },
      { id: 'fam-4', name: 'Real Estate Rent Inc', type: 'Household Rent', date: 'Jul 01, 2026', status: 'Completed', amount: -1420.00 }
    ],
    logs: [
      { id: 'f1', date: '2026-07-16', description: 'Bought groceries at Sunset Supermarket', value: '₹17,800' },
      { id: 'f2', date: '2026-07-14', description: 'Utility Bill Scheduled: High-Speed Fiber Net', value: '₹5,400' }
    ]
  }
];
