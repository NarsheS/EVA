
"use client";

import { useState } from "react";
import type { SubmitEvent } from "react";
import type {
  EventEntry,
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

function EventSection({
  scenario,
  onUpdate,
}: ScenarioInfoSectionProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [editingEntry, setEditingEntry] = useState<EventEntry | null>(null);

  function addEvent(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!title.trim()) return;

    onUpdate({
      events: [
        ...scenario.events,
        {
          id: crypto.randomUUID(),
          title: title.trim(),
          description: description.trim(),
          status: "upcoming",
        },
      ],
    });

    setTitle("");
    setDescription("");
  }

  function saveEdit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!editingEntry || !editingEntry.title.trim()) return;

    onUpdate({
      events: scenario.events.map((item) =>
        item.id === editingEntry.id
          ? {
              ...item,
              title: editingEntry.title.trim(),
              description: editingEntry.description.trim(),
            }
          : item
      ),
    });

    setEditingEntry(null);
  }

  function removeEvent(id: string) {
    onUpdate({
      events: scenario.events.filter((item) => item.id !== id),
    });

    if (editingEntry?.id === id) {
      setEditingEntry(null);
    }
  }

  function toggleStatus(item: EventEntry) {
    onUpdate({
      events: scenario.events.map((event) =>
        event.id === item.id
          ? {
              ...event,
              status:
                event.status === "upcoming" ? "completed" : "upcoming",
            }
          : event
      ),
    });
  }

  return (
    <div className="space-y-5">
      <form onSubmit={addEvent} className="space-y-3">
        <input
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="Event title"
          className={inputClass}
          required
        />

        <textarea
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          placeholder="What happened or is going to happen?"
          rows={3}
          className={inputClass}
        />

        <button type="submit" className={buttonClass}>
          Add Event
        </button>
      </form>

      <div className="space-y-3">
        {scenario.events.map((item) => (
          <div key={item.id} className={entryCardClass}>
            {editingEntry?.id === item.id ? (
              <form onSubmit={saveEdit} className="space-y-3">
                <input
                  value={editingEntry.title}
                  onChange={(event) =>
                    setEditingEntry({
                      ...editingEntry,
                      title: event.target.value,
                    })
                  }
                  placeholder="Event title"
                  className={inputClass}
                  required
                />

                <textarea
                  value={editingEntry.description}
                  onChange={(event) =>
                    setEditingEntry({
                      ...editingEntry,
                      description: event.target.value,
                    })
                  }
                  placeholder="Event description"
                  rows={3}
                  className={inputClass}
                />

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
                      {item.title}
                    </h3>

                    <span className="rounded-full bg-purple-500/10 px-2 py-1 text-xs capitalize text-purple-300">
                      {item.status}
                    </span>
                  </div>

                  <p className="mt-1 text-sm text-zinc-500">
                    {item.description || "No description provided."}
                  </p>

                  <button
                    type="button"
                    onClick={() => toggleStatus(item)}
                    className="mt-3 text-xs text-purple-400 hover:text-purple-300 cursor-pointer"
                  >
                    Mark as {item.status === "upcoming" ? "completed" : "upcoming"}
                  </button>
                </div>

                <div className="flex shrink-0 gap-3">
                  <button
                    type="button"
                    onClick={() => setEditingEntry({ ...item })}
                    className={editButtonClass}
                  >
                    Edit
                  </button>

                  <button
                    type="button"
                    onClick={() => removeEvent(item.id)}
                    className={removeButtonClass}
                  >
                    Remove
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}

        {scenario.events.length === 0 && (
          <p className="text-sm text-zinc-500">
            No events recorded yet. You can plan future events or add important
            events as they happen.
          </p>
        )}
      </div>
    </div>
  );
}

export default EventSection;