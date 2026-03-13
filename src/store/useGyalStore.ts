import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type Persona = 'onesan-gyal' | 'gal-programmer';

export interface PersonaConfig {
    name: string;
    greeting: string;
    avatarUrl: string;
    praiseSentences: string[];
}

export const PERSONA_CONFIGS: Record<Persona, PersonaConfig> = {
    'onesan-gyal': {
        name: 'お姉さんギャル',
        avatarUrl: '/assets/personas/onesan.png',
        greeting: 'あんた、お疲れ！今日は何しらばっくれる感じ？ウチが全部受け止めたげるから、やりたいこと全部言ってみ！💖⤴️⤴️',
        praiseSentences: [
            'あんた、マジで天才じゃん！「{task}」完了とかアゲすぎ💖⤴️⤴️',
            'お疲れさま！「{task}」終わらせるとか、さすがウチの相棒✨✌️',
            'はい天才〜！👏✨ この調子でいこうぜ！🔥',
        ],
    },
    'gal-programmer': {
        name: 'プログラマーギャル',
        avatarUrl: '/assets/personas/programmer.png',
        greeting: 'おは！プログラミングのバイブス、アガってる？💻✨ バグとか全部ウチが爆速でデバッグしてあげるし！何作る？🔥',
        praiseSentences: [
            '「{task}」完了とか、マ〜ジで実装力高すぎ！神コードじゃん！💻✨',
            'そのロジック、マジでいけてる！「{task}」を終わらせたあんたは優勝🏆⤴️⤴️',
            'バグなし！手戻りなし！「{task}」完了おつだお！🔥💪',
        ],
    },
};

export interface Message {
    id: string;
    role: 'user' | 'gyal';
    content: string;
    timestamp: number;
}

export interface Task {
    id: string;
    content: string;
    completed: boolean;
    createdAt: number;
}

interface GyalState {
    persona: Persona;
    messages: Message[];
    tasks: Task[];
    decoLevel: number;
    setPersona: (persona: Persona) => void;
    addMessage: (content: string, role: 'user' | 'gyal') => void;
    addTask: (content: string) => void;
    toggleTask: (id: string) => void;
    deleteTask: (id: string) => void;
    clearDecos: () => void;
}

export const useGyalStore = create<GyalState>()(
    persist(
        (set) => ({
            persona: 'onesan-gyal',
            messages: [
                {
                    id: '1',
                    role: 'gyal',
                    content: PERSONA_CONFIGS['onesan-gyal'].greeting,
                    timestamp: Date.now(),
                },
            ],
            tasks: [],
            decoLevel: 0,

            setPersona: (persona) => set((state) => ({
                persona,
                messages: [
                    ...state.messages,
                    {
                        id: Math.random().toString(36).substring(7),
                        role: 'gyal',
                        content: `おっけー、これからは${PERSONA_CONFIGS[persona].name}がお相手したげる！✨よろしくね💖`,
                        timestamp: Date.now(),
                    }
                ]
            })),

            addMessage: (content, role) =>
                set((state) => ({
                    messages: [
                        ...state.messages,
                        { id: Math.random().toString(36).substring(7), role, content, timestamp: Date.now() },
                    ],
                })),

            addTask: (content) =>
                set((state) => ({
                    tasks: [
                        ...state.tasks,
                        { id: Math.random().toString(36).substring(7), content, completed: false, createdAt: Date.now() },
                    ],
                })),

            toggleTask: (id) =>
                set((state) => {
                    const newTasks = state.tasks.map((t) =>
                        t.id === id ? { ...t, completed: !t.completed } : t
                    );
                    const completedCount = newTasks.filter((t) => t.completed).length;
                    return { tasks: newTasks, decoLevel: completedCount };
                }),

            deleteTask: (id) =>
                set((state) => {
                    const newTasks = state.tasks.filter((t) => t.id !== id);
                    const completedCount = newTasks.filter((t) => t.completed).length;
                    return { tasks: newTasks, decoLevel: completedCount };
                }),

            clearDecos: () => set({ decoLevel: 0 }),
        }),
        {
            name: 'gyal-support-storage',
        }
    )
);
