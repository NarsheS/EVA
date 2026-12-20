
"use client";

import { useState } from "react";
import type { SubmitEvent } from "react";
import type {
  MemoryEntry,
  ScenarioInfoSectionProps,
} from "./types";

import {
  buttonClass,
  cancelButtonClass,
  editButtonClass,
  entryCardClass,
  inputClass,
  removeButtonClass,
} from "./formStyles";

function MemorySection({
  scenario,
  onUpdate,
}: ScenarioInfoSectionProps) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [importance, setImportance] =
    useState<MemoryEntry["importance"]>("medium");

  const [editingEntry, setEditingEntry] = useState<MemoryEntry | null>(null);

  function addMemory(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!title.trim() || !content.trim()) return;

    onUpdate({
      memories: [
        ...scenario.memories,
        {
          id: crypto.randomUUID(),
          title: title.trim(),
          content: content.trim(),
          importance,
        },
      ],
    });

    setTitle("");
    setContent("");
    setImportance("medium");
  }

  function saveEdit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    if (
      !editingEntry ||
      !editingEntry.title.trim() ||
      !editingEntry.content.trim()
    ) {
      return;
    }

    onUpdate({
      memories: scenario.memories.map((memory) =>
        memory.id === editingEntry.id
          ? {
              ...memory,
              title: editingEntry.title.trim(),
              content: editingEntry.content.trim(),
              importance: editingEntry.importance,
            }
          : memory
      ),
    });

    setEditingEntry(null);
  }

  function removeMemory(id: string) {
    onUpdate({
      memories: scenario.memories.filter((memory) => memory.id !== id),
    });

    if (editingEntry?.id === id) {
      setEditingEntry(null);
    }
  }

  return (
    <div className="space-y-5">
      <form onSubmit={addMemory} className="space-y-3">
        <input
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="Memory title"
          className={inputClass}
          required
        />

        <textarea
          value={content}
          onChange={(event) => setContent(event.target.value)}
          placeholder="What should be remembered?"
          rows={3}
          className={inputClass}
          required
        />

        <select
          value={importance}
          onChange={(event) =>
            setImportance(event.target.value as MemoryEntry["importance"])
          }
          className={inputClass}
        >
          <option value="low">Low importance</option>
          <option value="medium">Medium importance</option>
          <option value="high">High importance</option>
        </select>

        <button type="submit" className={buttonClass}>
          Add Memory
        </button>
      </form>

      <div className="space-y-3">
        {scenario.memories.map((memory) => (
          <div key={memory.id} className={entryCardClass}>
            {editingEntry?.id === memory.id ? (
              <form onSubmit={saveEdit} className="space-y-3">
                <input
                  value={editingEntry.title}
                  onChange={(event) =>
                    setEditingEntry({
                      ...editingEntry,
                      title: event.target.value,
                    })
                  }
                  placeholder="Memory title"
                  className={inputClass}
                  required
                />

                <textarea
                  value={editingEntry.content}
                  onChange={(event) =>
                    setEditingEntry({
                      ...editingEntry,
                      content: event.target.value,
                    })
                  }
                  placeholder="Memory content"
                  rows={3}
                  className={inputClass}
                  required
                />

                <select
                  value={editingEntry.importance}
                  onChange={(event) =>
                    setEditingEntry({
                      ...editingEntry,
                      importance: event.target.value as MemoryEntry["importance"],
                    })
                  }
                  className={inputClass}
                >
                  <option value="low">Low importance</option>
                  <option value="medium">Medium importance</option>
                  <option value="high">High importance</option>
                </select>

                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setEditingEntry(null)}
                    className={cancelButtonClass}
                  >
                    Cancel
                  </button>

                  <button type="submit" className={buttonClass}>
                    Save Changes
                  </button>
                </div>
              </form>
            ) : (
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-medium text-white">
                      {memory.title}
                    </h3>

                    <span className="rounded-full bg-purple-500/10 px-2 py-1 text-xs capitalize text-purple-300">
                      {memory.importance}
                    </span>
                  </div>

                  <p className="mt-2 text-sm text-zinc-500">
                    {memory.content}
                  </p>
                </div>

                <div className="flex shrink-0 gap-3">
                  <button
                    type="button"
                    onClick={() => setEditingEntry({ ...memory })}
                    className={editButtonClass}
                  >
                    Edit
                  </button>

                  <button
                    type="button"
                    onClick={() => removeMemory(memory.id)}
                    className={removeButtonClass}
                  >
                    Remove
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}

        {scenario.memories.length === 0 && (
          <p className="text-sm text-zinc-500">
            No memories stored yet. You can save important details manually
            whenever you want.
          </p>
        )}
      </div>
    </div>
  );
}

export default MemorySection;