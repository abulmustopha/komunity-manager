const communityData = {
    overview: {
        totalHouses: 42,
        occupied: 38,
        vacant: 4,
        totalDuesCollected: "$45,200",
        outstandingDues: "$3,600"
    },
    representatives: [
        {
            id: 'r1',
            name: 'Eleanor Vance',
            houseId: 'H-01',
            role: 'President',
            image: 'https://ui-avatars.com/api/?name=Eleanor+Vance&background=8b5cf6&color=fff',
            phone: '+1 (555) 019-2831',
            email: 'eleanor.v@nexus.com'
        },
        {
            id: 'r2',
            name: 'Marcus Sterling',
            houseId: 'H-02',
            role: 'Treasurer',
            image: 'https://ui-avatars.com/api/?name=Marcus+Sterling&background=10b981&color=fff',
            phone: '+1 (555) 018-9922',
            email: 'marcus.s@nexus.com'
        },
        {
            id: 'r3',
            name: 'Sophia Chen',
            houseId: 'H-05',
            role: 'Committee',
            image: 'https://ui-avatars.com/api/?name=Sophia+Chen&background=3b82f6&color=fff',
            phone: '+1 (555) 016-7734',
            email: 'sophia.c@nexus.com'
        },
        {
            id: 'r4',
            name: 'Jackson Brooks',
            houseId: 'H-08',
            role: 'Resident',
            image: 'https://ui-avatars.com/api/?name=Jackson+Brooks&background=f59e0b&color=fff',
            phone: '+1 (555) 014-8851',
            email: 'jackson.b@nexus.com'
        },
        {
            id: 'r5',
            name: 'Isabella Mateo',
            houseId: 'H-12',
            role: 'Resident',
            image: 'https://ui-avatars.com/api/?name=Isabella+Mateo&background=ec4899&color=fff',
            phone: '+1 (555) 013-1123',
            email: 'isabella.m@nexus.com'
        }
    ],
    houses: [
        { id: 'H-01', status: 'occupied', owner: 'Eleanor Vance', lastPayment: '2023-10-01' },
        { id: 'H-02', status: 'occupied', owner: 'Marcus Sterling', lastPayment: '2023-10-05' },
        { id: 'H-03', status: 'vacant', owner: 'N/A', lastPayment: 'N/A' },
        { id: 'H-04', status: 'delinquent', owner: 'John Doe', lastPayment: '2023-08-15' },
        { id: 'H-05', status: 'occupied', owner: 'Sophia Chen', lastPayment: '2023-10-10' },
        { id: 'H-06', status: 'occupied', owner: 'Alan Turing', lastPayment: '2023-10-02' },
        { id: 'H-07', status: 'occupied', owner: 'Ada Lovelace', lastPayment: '2023-10-03' },
        { id: 'H-08', status: 'occupied', owner: 'Jackson Brooks', lastPayment: '2023-10-11' },
        { id: 'H-09', status: 'vacant', owner: 'N/A', lastPayment: 'N/A' },
        { id: 'H-10', status: 'delinquent', owner: 'Richard Roe', lastPayment: '2023-07-22' },
        { id: 'H-11', status: 'occupied', owner: 'Grace Hopper', lastPayment: '2023-10-08' },
        { id: 'H-12', status: 'occupied', owner: 'Isabella Mateo', lastPayment: '2023-10-14' }
    ],
    dues: [
        { id: 'D-1021', houseId: 'H-01', owner: 'Eleanor Vance', item: 'Monthly HOA Due', amount: '$150.00', date: 'Oct 01, 2023', status: 'paid' },
        { id: 'D-1022', houseId: 'H-02', owner: 'Marcus Sterling', item: 'Pool Maintenance', amount: '$150.00', date: 'Oct 05, 2023', status: 'paid' },
        { id: 'D-1023', houseId: 'H-04', owner: 'John Doe', item: 'Trash Collection & HOA Due', amount: '$300.00', date: 'Oct 01, 2023', status: 'overdue' },
        { id: 'D-1024', houseId: 'H-05', owner: 'Sophia Chen', item: 'Monthly HOA Due', amount: '$150.00', date: 'Oct 10, 2023', status: 'paid' },
        { id: 'D-1025', houseId: 'H-10', owner: 'Richard Roe', item: 'Special Assessment (Roof)', amount: '$450.00', date: 'Oct 01, 2023', status: 'overdue' },
        { id: 'D-1026', houseId: 'H-08', owner: 'Jackson Brooks', item: 'Monthly HOA Due', amount: '$150.00', date: 'Oct 11, 2023', status: 'pending' }
    ],
    announcements: [
        { id: 'A-1', title: 'Annual Community Meeting', content: 'Please join us for the annual community meeting on Nov 15th at the Clubhouse to discuss the budget and elections.', date: 'Oct 20, 2023', author: 'Eleanor Vance', priority: 'high' },
        { id: 'A-2', title: 'Pool Maintenance Schedule', content: 'The community pool will be closed for quarterly maintenance from Oct 25th to Oct 28th.', date: 'Oct 18, 2023', author: 'Marcus Sterling', priority: 'medium' },
        { id: 'A-3', title: 'New Visitor Parking Rules', content: 'A reminder that visitor parking is limited to 48 hours. Please register your guests at the main gate.', date: 'Oct 15, 2023', author: 'Sophia Chen', priority: 'low' }
    ],
    fundraising: [
        { id: 'F-1', title: 'New Playground Equipment', description: 'Raising funds to upgrade the children\'s playground with safer and more modern equipment.', target: 5000, raised: 3250, deadline: 'Nov 30, 2023' },
        { id: 'F-2', title: 'Community Garden Extension', description: 'Expanding our community garden to allow 20 more plots for interested households.', target: 2000, raised: 800, deadline: 'Dec 15, 2023' },
        { id: 'F-3', title: 'Security Camera Upgrades', description: 'Replacing the older security cameras in the common areas with new 4K models.', target: 3500, raised: 3500, deadline: 'Oct 01, 2023' }
    ]
};
