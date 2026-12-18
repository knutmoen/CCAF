(function () {
  'use strict';
  const { domains, questions, sources } = window.CCA_EXAM_BANK;
  const site = window.CCA_SITE;
  const node = (tag, className, text) => {
    const result = document.createElement(tag);
    if (className) result.className = className;
    if (text !== undefined) result.textContent = text;
    return result;
  };
  // Course selections are study recommendations, not official prerequisites.
  const courses = {
    api: ['Building with the Claude API', 'building-with-the-claude-api'],
    platform: ['Claude Platform 101', 'claude-platform-101'],
    subagents: ['Introduction to subagents', 'introduction-to-subagents'],
    mcp: ['Introduction to Model Context Protocol', 'introduction-to-model-context-protocol'],
    tools: ['Tool use with the Messages API', 'tool-use-with-the-messages-api'],
    code: ['Claude Code in Action', 'claude-code-in-action'],
    skills: ['Introduction to agent skills', 'introduction-to-agent-skills'],
    evals: ['Introduction to evals', 'introduction-to-evals']
  };
  const coursePlan = {
    1: { ids: ['api', 'platform', 'subagents'], en: 'Focus on agents and workflows, tool loops, delegation and sessions.', nb: 'Fokuser på agenter og arbeidsflyter, verktøyløkker, delegering og sesjoner.' },
    2: { ids: ['mcp', 'api', 'tools'], en: 'Focus on tool use and MCP clients, servers and resources.', nb: 'Fokuser på verktøybruk og MCP-klienter, servere og ressurser.' },
    3: { ids: ['code', 'skills', 'subagents'], en: 'Focus on project instructions, skills, permissions and workflows.', nb: 'Fokuser på prosjektinstruksjoner, skills, tillatelser og arbeidsflyter.' },
    4: { ids: ['api', 'evals'], en: 'Focus on prompting, structured output and evaluations.', nb: 'Fokuser på prompting, strukturerte svar og evaluering.' },
    5: { ids: ['api', 'platform', 'subagents'], en: 'Focus on context management, sources and agent handoffs.', nb: 'Fokuser på konteksthåndtering, kilder og overlevering mellom agenter.' }
  };
  function render() {
    const grid = document.getElementById('domain-grid');
    if (grid) {
      document.getElementById('question-total').textContent = questions.length;
      const panels = domains.map(domain => {
        const panel = node('article', 'domain-panel');
        const top = node('div', 'domain-top');
        top.append(node('span', '', site.t('domain') + ' ' + String(domain.id).padStart(2, '0')), node('span', 'weight', domain.weight + '%'));
        const title = node('h3', '', domain.name);
        title.lang = 'en'; title.translate = false;
        const topics = node('ul', 'topic-list');
        topics.lang = 'en'; topics.translate = false;
        for (const topic of domain.topics) topics.append(node('li', '', topic));
        const courseSection = node('div', 'domain-courses');
        courseSection.append(node('strong', '', site.language === 'nb' ? 'Anbefalte kurs' : 'Recommended courses'));
        courseSection.append(node('p', '', coursePlan[domain.id][site.language]));
        const courseList = node('ul');
        for (const id of coursePlan[domain.id].ids) {
          const [name, slug] = courses[id];
          const item = node('li');
          const courseLink = node('a', '', name + ' ↗');
          courseLink.href = 'https://academy.claude.com/courses/' + slug;
          courseLink.target = '_blank'; courseLink.rel = 'noopener noreferrer';
          item.append(courseLink); courseList.append(item);
        }
        courseSection.append(courseList);
        const bottom = node('div', 'domain-bottom');
        const count = questions.filter(question => question.domain === domain.id).length;
        const link = node('a', '', site.t('studyDomain') + ' →');
        link.href = './practice-exam.html?domain=' + domain.id;
        bottom.append(node('span', '', count + ' ' + site.t('questions')), link);
        panel.append(top, title, node('p', '', domain.description[site.language]), topics, courseSection, bottom);
        return panel;
      });
      grid.replaceChildren(...panels);
    }
    const catalog = document.getElementById('source-catalog');
    if (catalog && !catalog.children.length) {
      for (const [id, source] of Object.entries(sources).filter(([id]) => !['guide', 'certprep', 'paluch'].includes(id))) {
        const item = node('li'); item.id = 'source-' + id;
        const link = node('a', '', source.title + ' ↗');
        link.href = source.url; link.target = '_blank'; link.rel = 'noopener noreferrer'; link.lang = 'en';
        item.append(link, node('span', '', source.publisher));
        catalog.append(item);
      }
    }
  }
  render();
  document.addEventListener('cca:language', render);
})();
