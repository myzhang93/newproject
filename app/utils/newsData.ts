// 新闻数据工具函数

export interface NewsMeta {
  title: string;
  image: string;
  description: string;
  date: string;
}

// 解析markdown文件，提取标题、图片和第一句话
export async function getNewsMetaFromMd(newsId: string): Promise<NewsMeta | null> {
  try {
    const response = await fetch(`/docs/${newsId}.md`);
    if (!response.ok) {
      return null;
    }
    
    const text = await response.text();
    
    // 解析frontmatter
    let frontMatter: any = {};
    let content = text;
    
    if (text.startsWith('---')) {
      const endIndex = text.indexOf('---', 3);
      if (endIndex !== -1) {
        const frontMatterText = text.substring(3, endIndex).trim();
        content = text.substring(endIndex + 3).trim();
        
        frontMatterText.split('\n').forEach((line) => {
          const colonIndex = line.indexOf(':');
          if (colonIndex > 0) {
            const key = line.substring(0, colonIndex).trim();
            let value = line.substring(colonIndex + 1).trim();
            if ((value.startsWith('"') && value.endsWith('"')) || 
                (value.startsWith("'") && value.endsWith("'"))) {
              value = value.slice(1, -1);
            }
            frontMatter[key] = value;
          }
        });
      }
    }
    
    // 提取第一张图片
    let firstImage = '';
    const imageMatch = content.match(/!\[.*?\]\((.*?)\)/);
    if (imageMatch) {
      firstImage = imageMatch[1];
    } else if (frontMatter.featured_image) {
      firstImage = frontMatter.featured_image;
    }
    
    // 提取第一句话（去除markdown标记和图片）
    let firstSentence = '';
    // 先移除frontmatter和标题、图片等markdown语法
    let cleanContent = content
      .replace(/^---[\s\S]*?---\s*/g, '') // 移除frontmatter（如果还在）
      .replace(/^#+\s+.*$/gm, '') // 移除标题行
      .replace(/!\[.*?\]\(.*?\)/g, '') // 移除图片
      .replace(/^Image Source:.*$/gm, '') // 移除图片来源行
      .replace(/\n\n+/g, '\n') // 合并多个换行
      .trim();
    
    // 移除链接标记但保留文本
    cleanContent = cleanContent.replace(/\[([^\]]+)\]\([^\)]+\)/g, '$1');
    
    // 找到第一个非空段落，然后提取第一句话
    const paragraphs = cleanContent.split(/\n\n+/).filter(p => p.trim().length > 0);
    if (paragraphs.length > 0) {
      const firstParagraph = paragraphs[0].trim();
      // 找到第一个句子（以句号、问号或感叹号结尾）
      const sentenceMatch = firstParagraph.match(/^([^.!?]+[.!?])/);
      if (sentenceMatch) {
        firstSentence = sentenceMatch[1].trim();
      } else {
        // 如果没有句号，取前150个字符
        firstSentence = firstParagraph.substring(0, 150).trim();
        if (firstParagraph.length > 150) {
          firstSentence += '...';
        }
      }
    }
    
    return {
      title: frontMatter.title || 'Untitled',
      image: firstImage || '/news/default.jpg',
      description: firstSentence || frontMatter.description || '',
      date: frontMatter.date || new Date().toISOString().split('T')[0],
    };
  } catch (error) {
    console.error('Error loading news meta:', error);
    return null;
  }
}

