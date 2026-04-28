const SK = 'nv5';

const DFLT = [
  {
    id: 'd1',
    title: 'Q4 Roadmap Meeting',
    content: 'Key discussion points:\n- Feature launch: Nov 15\n- Weekly sync Monday 10am\n- Cloud budget approved ₹2.4L\n- Design review pending from Priya',
    type: 'public',
    password: '',
    created: Date.now() - 172800000,
    updated: Date.now() - 86400000,
  },
  {
    id: 'd2',
    title: 'Personal Diary',
    content: 'Today was a great day. Long morning walk, finished reading Atomic Habits. Feeling motivated about the new project.',
    type: 'private',
    password: '1234',
    created: Date.now() - 86400000,
    updated: Date.now() - 43200000,
  },
  {
    id: 'd3',
    title: 'Project Brainstorm',
    content: 'Ideas:\n1. Habit tracker with streaks\n2. Local food discovery\n3. Study group finder\n4. Freelance invoice generator',
    type: 'public',
    password: '',
    created: Date.now() - 43200000,
    updated: Date.now() - 7200000,
  },
  {
    id: 'd4',
    title: 'Bank & Finance',
    content: 'HDFC Savings: XXXX4521\nIFSC: HDFC0001234\nSIP: ₹5000/mo\nPPF balance check: March end',
    type: 'private',
    password: 'bank@123',
    created: Date.now() - 7200000,
    updated: Date.now() - 3600000,
  },
];

export const loadNotes = () => {
  try {
    const d = localStorage.getItem(SK);
    return d ? JSON.parse(d) : DFLT;
  } catch {
    return DFLT;
  }
};

export const saveNotes = (notes) => {
  try {
    localStorage.setItem(SK, JSON.stringify(notes));
  } catch {}
};
