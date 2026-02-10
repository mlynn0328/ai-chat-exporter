import { useState } from 'react'

function App() {
  const [inputText, setInputText] = useState('')
  const [markdown, setMarkdown] = useState('')
  const [isParsing, setIsParsing] = useState(false)
  const [userName, setUserName] = useState('あなた')
  const [aiName, setAiName] = useState('ChatGPT')

  const parseContent = () => {
    setIsParsing(true)
    try {
      let extractedText = `# AI Chat Export\n\n`

      // Work with plain text
      let text = inputText

      // Common patterns for user messages
      const userPatterns = [
        // ChatGPT patterns
        /^You\n/gm,
        /^You:\n/gm,
        /^あなた\n/gm,
        /^あなた:\n/gm,
        /^あなた：\n/gm,
        // Gemini patterns
        /^## Prompt:\n/gm,
        /^## Prompt：\n/gm,
      ]

      // Common patterns for AI messages
      const aiPatterns = [
        // ChatGPT patterns
        /^ChatGPT\n/gm,
        /^ChatGPT:\n/gm,
        /^ChatGPT：\n/gm,
        /^ChatGPT said:\n/gm,
        // Gemini patterns
        /^## Response:\n/gm,
        /^## Response：\n/gm,
      ]

      // Replace user patterns
      userPatterns.forEach(pattern => {
        text = text.replace(pattern, `**${userName}**:\n`)
      })

      // Replace AI patterns
      aiPatterns.forEach(pattern => {
        text = text.replace(pattern, `**${aiName}**:\n`)
      })

      // Add some structure - separate messages with horizontal rules
      // Look for the pattern of **name**: and add --- before it (except first)
      const lines = text.split('\n')
      let result = ''
      let isFirstMessage = true

      for (let i = 0; i < lines.length; i++) {
        const line = lines[i]
        if (line.startsWith(`**${userName}**:`) || line.startsWith(`**${aiName}**:`)) {
          if (!isFirstMessage) {
            result += '\n---\n\n'
          }
          isFirstMessage = false
        }
        result += line + '\n'
      }

      extractedText += result.trim()
      setMarkdown(extractedText)
    } catch (error) {
      console.error(error)
      alert('パースに失敗しました。')
    } finally {
      setIsParsing(false)
    }
  }

  const downloadFile = () => {
    const blob = new Blob([markdown], { type: 'text/markdown' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `chat_export_${new Date().getTime()}.md`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  return (
    <div className="App">
      <h1>AI Chat Exporter</h1>
      <p className="subtitle">
        ChatGPTの共有画面で <b>Ctrl+A & Ctrl+C</b> してから、下のボックスに <b>Ctrl+V</b> してね！
      </p>

      <div className="card">
        <div className="name-settings">
          <div className="name-input-group">
            <label htmlFor="userName">ユーザー名:</label>
            <input
              id="userName"
              type="text"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              placeholder="あなた"
            />
          </div>
          <div className="name-input-group">
            <label htmlFor="aiName">AI名:</label>
            <input
              id="aiName"
              type="text"
              value={aiName}
              onChange={(e) => setAiName(e.target.value)}
              placeholder="ChatGPT"
            />
          </div>
        </div>

        <div style={{ textAlign: 'right', fontSize: '0.8rem', color: '#94a3b8', marginBottom: '0.5rem' }}>
          入力文字数: {inputText.length.toLocaleString()}
        </div>
        <textarea
          placeholder="ここにコピーした内容を貼り付けて..."
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
        />

        <div className="actions">
          <button
            className="btn-primary"
            onClick={parseContent}
            disabled={!inputText || isParsing}
          >
            {isParsing ? 'Parsing...' : '✨ パースを実行'}
          </button>

          {markdown && (
            <button className="btn-primary" onClick={downloadFile} style={{ background: 'linear-gradient(135deg, #10b981, #059669)' }}>
              📥 ダウンロード (.md)
            </button>
          )}
        </div>

        {markdown && (
          <div className="preview-container">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <h3 style={{ margin: 0, color: '#60a5fa' }}>Preview:</h3>
              <span style={{ fontSize: '0.8rem', color: '#94a3b8' }}>
                出力文字数: {markdown.length.toLocaleString()}
              </span>
            </div>
            <div className="preview-area">
              <pre>{markdown}</pre>
            </div>
          </div>
        )}
      </div>

      <footer style={{ marginTop: '3rem', color: '#64748b', fontSize: '0.9rem' }}>
        Made with ❤️ by アングラ
      </footer>
    </div>
  )
}

export default App
