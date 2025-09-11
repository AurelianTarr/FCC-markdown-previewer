import React, { useState, useEffect } from 'react';
import { marked } from 'marked';
import './App.css'

const defaultMarkdown = `# Welcome to my React Markdown Previewer!

## This is a sub-heading...

![React logo](https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg)

You can also include a link, like this: [Google](https://www.google.com)

You can use inline code, like \`<div></div>\`.

\`\`\`javascript
const sayHello = () => {

  console.log('Hello, world!');
};
\`\`\`

A list item:

* First item
* Second item

> This is a blockquote.

**This is bolded text.**`;

// Configure marked.js to handle line breaks
marked.use({
    breaks: true
});

const App: React.FC = () => {
    const [markdownText, setMarkdownText] = useState('');

    useEffect(() => {
        setMarkdownText(defaultMarkdown);
    }, []);

    const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        setMarkdownText(e.target.value);
    };

    return (
        <div className="container">
            <h1>Markdown Previewer</h1>
            <div className="editor-container">
                <h2 className="editor-title">Editor</h2>
                <textarea
                    id="editor"
                    value={markdownText}
                    onChange={handleChange}
                ></textarea>
            </div>
            <div className="preview-container">
                <h2 className="preview-title">Preview</h2>
                <div
                    id="preview"
                    dangerouslySetInnerHTML={{ __html: marked(markdownText) }}
                />
            </div>
        </div>
    );
};

export default App;