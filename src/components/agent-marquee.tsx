import {
  ClaudeIcon,
  ChatGPTIcon,
  GeminiIcon,
  GrokIcon,
  CopilotIcon,
  PerplexityIcon,
  DeepSeekIcon,
} from './agent-icons';

const platforms: { name: string; icon: (uid: string) => React.ReactNode }[] = [
  { name: 'Claude', icon: () => <ClaudeIcon className="kn-agent-icon" /> },
  { name: 'ChatGPT', icon: (uid) => <ChatGPTIcon className="kn-agent-icon" uid={uid} /> },
  { name: 'Gemini', icon: () => <GeminiIcon className="kn-agent-icon" /> },
  { name: 'Grok', icon: () => <GrokIcon className="kn-agent-icon" /> },
  { name: 'Copilot', icon: (uid) => <CopilotIcon className="kn-agent-icon" uid={uid} /> },
  { name: 'Perplexity', icon: () => <PerplexityIcon className="kn-agent-icon" /> },
  { name: 'DeepSeek', icon: () => <DeepSeekIcon className="kn-agent-icon" /> },
];

export function AgentMarquee() {
  return (
    <div className="kn-agent-panel">
      <span className="kn-agent-panel-label">Designed for the modern search ecosystem</span>
      <div className="kn-agent-marquee">
        <div className="kn-agent-track">
          {platforms.map((p) => (
            <span key={p.name} className="kn-agent-item">
              {p.icon(`a-${p.name}`)}
              {p.name}
            </span>
          ))}
          {platforms.map((p) => (
            <span key={`${p.name}-dup`} className="kn-agent-item" aria-hidden="true">
              {p.icon(`b-${p.name}`)}
              {p.name}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
