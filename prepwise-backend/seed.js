const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Question = require('./models/Question');

dotenv.config();

const questions = [
  // ===== OS (Operating Systems) =====
  {
    subject: 'OS',
    questionText: 'What is an operating system? Explain its main functions.',
    expectedKeywords: ['resource management', 'process management', 'memory management', 'file system', 'hardware', 'software', 'interface', 'user'],
  },
  {
    subject: 'OS',
    questionText: 'What is the difference between a process and a thread?',
    expectedKeywords: ['process', 'thread', 'memory', 'lightweight', 'shared', 'independent', 'execution', 'context switch'],
  },
  {
    subject: 'OS',
    questionText: 'Explain the concept of deadlock and its necessary conditions.',
    expectedKeywords: ['deadlock', 'mutual exclusion', 'hold and wait', 'no preemption', 'circular wait', 'resource', 'process'],
  },
  {
    subject: 'OS',
    questionText: 'What are the different types of CPU scheduling algorithms?',
    expectedKeywords: ['FCFS', 'SJF', 'round robin', 'priority', 'scheduling', 'preemptive', 'non-preemptive', 'turnaround time'],
  },
  {
    subject: 'OS',
    questionText: 'What is virtual memory and how does it work?',
    expectedKeywords: ['virtual memory', 'paging', 'page table', 'swap', 'physical memory', 'logical address', 'demand paging', 'page fault'],
  },

  // ===== DBMS (Database Management Systems) =====
  {
    subject: 'DBMS',
    questionText: 'What is a DBMS? How is it different from a file system?',
    expectedKeywords: ['database', 'data redundancy', 'data consistency', 'query', 'ACID', 'security', 'concurrent', 'structured'],
  },
  {
    subject: 'DBMS',
    questionText: 'What is normalization? Explain its types.',
    expectedKeywords: ['normalization', '1NF', '2NF', '3NF', 'BCNF', 'redundancy', 'dependency', 'functional dependency', 'anomaly'],
  },
  {
    subject: 'DBMS',
    questionText: 'Explain the ACID properties of a transaction.',
    expectedKeywords: ['atomicity', 'consistency', 'isolation', 'durability', 'transaction', 'commit', 'rollback'],
  },
  {
    subject: 'DBMS',
    questionText: 'What are joins in SQL? Explain different types.',
    expectedKeywords: ['join', 'inner join', 'outer join', 'left join', 'right join', 'cross join', 'tables', 'relation'],
  },
  {
    subject: 'DBMS',
    questionText: 'What is indexing in a database? Why is it important?',
    expectedKeywords: ['index', 'search', 'B-tree', 'performance', 'query', 'primary', 'secondary', 'clustering'],
  },

  // ===== CN (Computer Networks) =====
  {
    subject: 'CN',
    questionText: 'Explain the OSI model and its seven layers.',
    expectedKeywords: ['physical', 'data link', 'network', 'transport', 'session', 'presentation', 'application', 'OSI', 'layer'],
  },
  {
    subject: 'CN',
    questionText: 'What is the difference between TCP and UDP?',
    expectedKeywords: ['TCP', 'UDP', 'connection', 'reliable', 'unreliable', 'handshake', 'speed', 'packet', 'stream'],
  },
  {
    subject: 'CN',
    questionText: 'What is DNS and how does it work?',
    expectedKeywords: ['DNS', 'domain name', 'IP address', 'resolver', 'query', 'hierarchy', 'server', 'translation'],
  },
  {
    subject: 'CN',
    questionText: 'Explain the concept of subnetting.',
    expectedKeywords: ['subnet', 'mask', 'IP address', 'network', 'host', 'CIDR', 'division', 'broadcast'],
  },
  {
    subject: 'CN',
    questionText: 'What is HTTP? How does HTTPS differ from HTTP?',
    expectedKeywords: ['HTTP', 'HTTPS', 'protocol', 'SSL', 'TLS', 'encryption', 'secure', 'port', 'web'],
  },

  // ===== OOPS (Object-Oriented Programming) =====
  {
    subject: 'OOPS',
    questionText: 'What are the four main principles of OOP?',
    expectedKeywords: ['encapsulation', 'abstraction', 'inheritance', 'polymorphism', 'object', 'class'],
  },
  {
    subject: 'OOPS',
    questionText: 'What is polymorphism? Explain with examples.',
    expectedKeywords: ['polymorphism', 'overloading', 'overriding', 'compile time', 'runtime', 'method', 'function', 'dynamic'],
  },
  {
    subject: 'OOPS',
    questionText: 'Explain the concept of inheritance and its types.',
    expectedKeywords: ['inheritance', 'single', 'multiple', 'multilevel', 'hierarchical', 'parent', 'child', 'base', 'derived'],
  },
  {
    subject: 'OOPS',
    questionText: 'What is the difference between an abstract class and an interface?',
    expectedKeywords: ['abstract', 'interface', 'implementation', 'method', 'multiple inheritance', 'instance', 'contract', 'concrete'],
  },
  {
    subject: 'OOPS',
    questionText: 'What is encapsulation and why is it important?',
    expectedKeywords: ['encapsulation', 'data hiding', 'access modifier', 'private', 'public', 'getter', 'setter', 'security'],
  },

  // ===== DSA (Data Structures and Algorithms) =====
  {
    subject: 'DSA',
    questionText: 'What is the difference between an array and a linked list?',
    expectedKeywords: ['array', 'linked list', 'memory', 'contiguous', 'pointer', 'insertion', 'deletion', 'access', 'index'],
  },
  {
    subject: 'DSA',
    questionText: 'Explain the concept of time complexity and Big-O notation.',
    expectedKeywords: ['time complexity', 'Big-O', 'worst case', 'O(n)', 'O(1)', 'O(log n)', 'algorithm', 'efficiency'],
  },
  {
    subject: 'DSA',
    questionText: 'What is a binary search tree? What are its properties?',
    expectedKeywords: ['binary search tree', 'BST', 'left', 'right', 'node', 'sorted', 'search', 'insert', 'traversal'],
  },
  {
    subject: 'DSA',
    questionText: 'Explain stack and queue data structures with their applications.',
    expectedKeywords: ['stack', 'queue', 'LIFO', 'FIFO', 'push', 'pop', 'enqueue', 'dequeue', 'recursion', 'BFS'],
  },
  {
    subject: 'DSA',
    questionText: 'What are sorting algorithms? Compare quick sort and merge sort.',
    expectedKeywords: ['sorting', 'quick sort', 'merge sort', 'divide and conquer', 'pivot', 'time complexity', 'O(n log n)', 'stable'],
  },
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connected for seeding...');

    // Clear existing questions
    await Question.deleteMany({});
    console.log('Existing questions cleared.');

    // Insert new questions
    await Question.insertMany(questions);
    console.log(`${questions.length} questions seeded successfully!`);

    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error.message);
    process.exit(1);
  }
};

seedDB();
