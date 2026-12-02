import { CSSProperties } from "react";
import { getToolsForGroup, toolGroups } from "@/content/tools";

function ToolArrow() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg>;
}

export function ToolsContent() {
  return (
    <div className="toolsDirectory" aria-label="Tools directory">
      {toolGroups.map((group) => {
        const tools = getToolsForGroup(group.toolIds);
        return (
          <section className="toolsGroup" aria-labelledby={`tools-${group.id}`} key={group.id}>
            <header className="toolsGroupHead">
              <h2 id={`tools-${group.id}`}>{group.title}</h2>
              <span>{String(tools.length).padStart(2, "0")}</span>
            </header>
            <div className="toolsGroupGrid">
              {tools.map((tool) => (
                <a className="toolsCard" href={tool.href} target="_blank" rel="noopener noreferrer" aria-label={`Get ${tool.name}`} key={`${group.id}-${tool.id}`}>
                  <span className="toolsIcon" style={{ "--tool-icon-background": tool.iconBackground } as CSSProperties}>
                    <img src={tool.icon} alt="" />
                  </span>
                  <span className="toolsCardCopy">
                    <strong>{tool.name}</strong>
                    <small>{tool.description}</small>
                  </span>
                  <i><ToolArrow /></i>
                </a>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
