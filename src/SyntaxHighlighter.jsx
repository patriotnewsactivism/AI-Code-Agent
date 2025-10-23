import React, { useState, useRef, useEffect } from 'react';
import { Highlight, themes } from 'prism-react-renderer';
import './SyntaxHighlighter.css';

const SyntaxHighlighter = ({ 
  value, 
  onChange, 
  language = 'javascript', 
  className = '',
  disabled = false,
  ...props 
}) => {
  const [code, setCode] = useState(value || '');
  const textareaRef = useRef(null);

  // Update internal state when value prop changes
  useEffect(() => {
    setCode(value || '');
  }, [value]);

  const handleKeyDown = (e) => {
    // Handle tab key
    if (e.key === 'Tab') {
      e.preventDefault();
      const start = e.target.selectionStart;
      const end = e.target.selectionEnd;
      const newCode = code.substring(0, start) + '  ' + code.substring(end);
      
      setCode(newCode);
      onChange?.(newCode);
      
      // Restore cursor position after re-render
      setTimeout(() => {
        textareaRef.current.selectionStart = textareaRef.current.selectionEnd = start + 2;
      }, 0);
    }
  };

  const handleChange = (e) => {
    const newCode = e.target.value;
    setCode(newCode);
    onChange?.(newCode);
  };

  const getLanguageFromPath = (filePath) => {
    if (!filePath) return 'javascript';
    const ext = filePath.split('.').pop().toLowerCase();
    
    const languageMap = {
      'js': 'javascript',
      'jsx': 'jsx',
      'ts': 'typescript',
      'tsx': 'tsx',
      'html': 'html',
      'htm': 'html',
      'css': 'css',
      'scss': 'scss',
      'sass': 'sass',
      'less': 'less',
      'json': 'json',
      'xml': 'xml',
      'svg': 'svg',
      'md': 'markdown',
      'sql': 'sql',
      'py': 'python',
      'php': 'php',
      'rb': 'ruby',
      'go': 'go',
      'java': 'java',
      'c': 'c',
      'cpp': 'cpp',
      'cs': 'csharp',
      'sh': 'bash',
      'yaml': 'yaml',
      'yml': 'yaml'
    };
    
    return languageMap[ext] || 'javascript';
  };

  const detectLanguage = () => {
    return getLanguageFromPath(props.filePath || '');
  };

  return (
    <div className={`syntax-highlighter ${className}`}>
      <Highlight
        theme={themes.vsDark}
        code={code}
        language={detectLanguage()}
      >
        {({ className, style, tokens, getLineProps, getTokenProps }) => (
          <pre className={`${className} syntax-highlighter-pre`} style={style}>
            <textarea
              ref={textareaRef}
              value={code}
              onChange={handleChange}
              onKeyDown={handleKeyDown}
              disabled={disabled}
              className="syntax-highlighter-textarea"
              spellCheck={false}
              {...props}
            />
            <code className="syntax-highlighter-code">
              {tokens.map((line, i) => (
                <div key={i} {...getLineProps({ line, key: i })}>
                  {line.map((token, key) => (
                    <span key={key} {...getTokenProps({ token, key })} />
                  ))}
                  <br />
                </div>
              ))}
            </code>
          </pre>
        )}
      </Highlight>
    </div>
  );
};

export default SyntaxHighlighter;