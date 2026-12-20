
"use client";

import { useState } from "react";
import type { SubmitEvent } from "react";
import type {
  LocationEntry,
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

function LocationSection({
  scenario,
  onUpdate,
}: ScenarioInfoSectionProps) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [editingEntry, setEditingEntry] = useState<LocationEntry | null>(null);

  function addLocation(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!name.trim()) return;

    onUpdate({
      locations: [
        ...scenario.locations,
        {
          id: crypto.randomUUID(),
          name: name.trim(),
          description: description.trim(),
        },
      ],
    });

    setName("");
    setDescription("");
  }

  function saveEdit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!editingEntry || !editingEntry.name.trim()) return;

    onUpdate({
      locations: scenario.locations.map((location) =>
        location.id === editingEntry.id
          ? {
              ...location,
              name: editingEntry.name.trim(),
              description: editingEntry.description.trim(),
            }
          : location
      ),
    });

    setEditingEntry(null);
  }

  function removeLocation(id: string) {
    onUpdate({
      locations: scenario.locations.filter(
        (location) => location.id !== id
      ),
    });

    if (editingEntry?.id === id) {
      setEditingEntry(null);
    }
  }

  return (
    <div className="space-y-5">
      <form onSubmit={addLocation} className="space-y-3">
        <input
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Location name"
          className={inputClass}
          required
        />

        <textarea
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          placeholder="Describe this location..."
          rows={3}
          className={inputClass}
        />

        <button type="submit" className={buttonClass}>
          Add Location
        </button>
      </form>

      <div className="space-y-3">
        {scenario.locations.map((location) => (
          <div key={location.id} className={entryCardClass}>
            {editingEntry?.id === location.id ? (
              <form onSubmit={saveEdit} className="space-y-3">
                <input
                  value={editingEntry.name}
                  onChange={(event) =>
                    setEditingEntry({
                      ...editingEntry,
                      name: event.target.value,
                    })
                  }
                  placeholder="Location name"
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
                  placeholder="Location description"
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
                  <h3 className="font-medium text-white">
                    {location.name}
                  </h3>

                  <p className="mt-1 text-sm text-zinc-500">
                    {location.description || "No description provided."}
                  </p>
                </div>

                <div className="flex shrink-0 gap-3">
                  <button
                    type="button"
                    onClick={() => setEditingEntry({ ...location })}
                    className={editButtonClass}
                  >
                    Edit
                  </button>

                  <button
                    type="button"
                    onClick={() => removeLocation(location.id)}
                    className={removeButtonClass}
                  >
                    Remove
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}

        {scenario.locations.length === 0 && (
          <p className="text-sm text-zinc-500">
            No locations added yet. You can add places manually or let the
            world develop through your conversations.
          </p>
        )}
      </div>
    </div>
  );
}

export default LocationSection;