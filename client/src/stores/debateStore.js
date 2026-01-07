import { create } from 'zustand';
import io from 'socket.io-client';

const API_URL = 'http://localhost:5000/api';

const useDebateStore = create((set, get) => ({
    socket: null,
    discussions: [],
    activeDiscussion: null,
    arguments: { for: [], against: [] },
    isLoading: false,
    error: null,

    // Initialize Socket.io
    connectSocket: () => {
        if (get().socket) return;
        const socket = io('http://localhost:5000');

        socket.on('connect', () => {
            console.log('Connected to socket server');
        });

        socket.on('new_argument', (newArg) => {
            const { activeDiscussion, arguments: currentArgs } = get();
            if (activeDiscussion && newArg.discussion_id === activeDiscussion._id) {
                const side = newArg.side; // 'for' or 'against'
                set({
                    arguments: {
                        ...currentArgs,
                        [side]: [newArg, ...currentArgs[side]].sort((a, b) => b.logical_score - a.logical_score)
                    }
                });
            }
        });

        socket.on('argument_upvoted', ({ id, upvotes }) => {
            const { arguments: currentArgs } = get();
            const updateList = (list) => list.map(arg => arg._id === id ? { ...arg, upvotes } : arg);

            set({
                arguments: {
                    for: updateList(currentArgs.for),
                    against: updateList(currentArgs.against)
                }
            });
        });

        set({ socket });
    },

    // Actions
    fetchDiscussions: async () => {
        set({ isLoading: true });
        try {
            const response = await fetch(`${API_URL}/discussions`);
            const data = await response.json();
            set({ discussions: data, isLoading: false });
        } catch (err) {
            set({ error: err.message, isLoading: false });
        }
    },

    fetchDiscussionDetails: async (id) => {
        set({ isLoading: true });
        try {
            const response = await fetch(`${API_URL}/discussions/${id}`);
            const data = await response.json();

            // Separate arguments by side
            const forArgs = data.arguments.filter(arg => arg.side === 'for');
            const againstArgs = data.arguments.filter(arg => arg.side === 'against');

            set({
                activeDiscussion: data.discussion,
                arguments: { for: forArgs, against: againstArgs },
                isLoading: false
            });

            // Join socket room
            const { socket } = get();
            if (socket) {
                socket.emit('join_discussion', id);
            }
        } catch (err) {
            set({ error: err.message, isLoading: false });
        }
    },

    postArgument: async (argumentData) => {
        console.log("Posting argument:", argumentData);
        try {
            const response = await fetch(`${API_URL}/arguments`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(argumentData)
            });
            if (!response.ok) throw new Error('Failed to post argument');
            return await response.json();
        } catch (err) {
            console.error(err);
            throw err;
        }
    },

    leaveDiscussion: () => {
        const { socket, activeDiscussion } = get();
        if (socket && activeDiscussion) {
            socket.emit('leave_discussion', activeDiscussion._id);
        }
        set({ activeDiscussion: null, arguments: { for: [], against: [] } });
    }
}));

export default useDebateStore;
