
"use client";

import { FormEvent, useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import {
  Plus,
  RefreshCw,
  Trash2,
  Upload,
  X,
  ImagePlus,
} from "lucide-react";

type Field = {
  key: string;
  label: string;
  type?: string;
  required?: boolean;
};

type Row = Record<string, unknown> & { id: string };

function formatValue(value: unknown, type?: string): string {
  if (value === null || value === undefined) return "";

  if (type === "tags" && Array.isArray(value)) {
    return value.join(", ");
  }

  if (type === "json") {
    return JSON.stringify(value, null, 2);
  }

  return String(value);
}

function parseJson(value: string, label: string) {
  if (!value.trim()) return [];

  try {
    return JSON.parse(value);
  } catch {
    throw new Error(`${label} must contain valid JSON.`);
  }
}

export default function ContentManager({
  table,
  title,
  fields,
}: {
  table: string;
  title: string;
  fields: Field[];
}) {
  const [rows, setRows] = useState<Row[]>([]);
  const [values, setValues] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState("");
  const [editing, setEditing] = useState<string | null>(null);
  const managerFields: Field[] =
  table === "projects"
    ? [
        ...fields,
        ...(!fields.some((field) => field.key === "featured")
          ? [
              {
                key: "featured",
                label: "Show on Homepage (Featured)",
                type: "checkbox",
              },
            ]
          : []),
        ...(!fields.some((field) => field.key === "show_coming_soon")
          ? [
              {
                key: "show_coming_soon",
                label: "Show Coming Soon Button",
                type: "checkbox",
              },
            ]
          : []),

...(!fields.some((field) => field.key === "home_sort_order")
  ? [
      {
        key: "home_sort_order",
        label: "Homepage Display Order",
        type: "number",
      },
    ]
  : []),

...(!fields.some((field) => field.key === "portfolio_sort_order")
  ? [
      {
        key: "portfolio_sort_order",
        label: "Portfolio Display Order",
        type: "number",
      },
    ]
  : []),

      ]
    : fields;

  async function load() {
    setBusy(true);
    setMessage("");

    try {
      const supabase = createClient();

      const { data, error } = await supabase
        .from(table)
        .select("*")
        .order("created_at", { ascending: false })
        .limit(100);

      if (error) throw error;

      setRows((data || []) as Row[]);
    } catch (err) {
      setMessage(
        err instanceof Error ? err.message : "Unable to load records."
      );
    } finally {
      setBusy(false);
    }
  }

  useEffect(() => {
    void load();
  }, [table]);

  function startEdit(row: Row) {
    setEditing(row.id);

    const next: Record<string, string> = {};

    managerFields.forEach((field) => {
      next[field.key] = formatValue(row[field.key], field.type);
    });

    setValues(next);
    setMessage("");
  }

  function startNew() {
    setEditing("new");
    setValues(
  Object.fromEntries(
    managerFields.map((field) => [
      field.key,
      field.type === "checkbox"
  ? "false"
  : field.type === "number"
    ? "0"
    : "",
    ])
  )
);
    setMessage("");
  }

  function updateValue(key: string, value: string) {
    setValues((current) => ({
      ...current,
      [key]: value,
    }));
  }

  async function uploadImage(file: File): Promise<string> {
    const formData = new FormData();
    formData.append("file", file);

    const response = await fetch("/api/admin/cloudinary-upload", {
      method: "POST",
      body: formData,
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.error || "Image upload failed.");
    }

    if (!result.secure_url) {
      throw new Error("Cloudinary did not return an image URL.");
    }

    return result.secure_url;
  }

  async function uploadProjectImage(
  key: "cover_image" | "interface_01" | "interface_02",
  file: File
) {
  setUploading(true);
  setMessage("");

  try {
    const url = await uploadImage(file);
    updateValue(key, url);
    setMessage(`${key.replace("_", " ")} uploaded. Save changes to store it.`);
  } catch (err) {
    setMessage(
      err instanceof Error ? err.message : "Image upload failed."
    );
  } finally {
    setUploading(false);
  }
}

  async function uploadGallery(files: FileList | null) {
    if (!files?.length) return;

    setUploading(true);
    setMessage("");

    try {
      const currentGallery = parseJson(
        values.gallery || "[]",
        "Gallery"
      );

      if (!Array.isArray(currentGallery)) {
        throw new Error("Gallery must be an array of image URLs.");
      }

      const uploadedUrls: string[] = [];

      for (const file of Array.from(files)) {
        const url = await uploadImage(file);
        uploadedUrls.push(url);
      }

      updateValue(
        "gallery",
        JSON.stringify([...currentGallery, ...uploadedUrls], null, 2)
      );

      setMessage(
        `${uploadedUrls.length} gallery image(s) uploaded. Save changes to store them.`
      );
    } catch (err) {
      setMessage(
        err instanceof Error ? err.message : "Gallery upload failed."
      );
    } finally {
      setUploading(false);
    }
  }

  function removeGalleryImage(index: number) {
    try {
      const gallery = parseJson(values.gallery || "[]", "Gallery");

      if (!Array.isArray(gallery)) return;

      const updated = gallery.filter((_: string, i: number) => i !== index);

      updateValue("gallery", JSON.stringify(updated, null, 2));
    } catch (err) {
      setMessage(
        err instanceof Error ? err.message : "Unable to update gallery."
      );
    }
  }

  async function save(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    setMessage("");

    try {
      const supabase = createClient();
      const payload: Record<string, unknown> = { ...values };

      managerFields.forEach((field) => {
        const value = values[field.key] ?? "";

        if (field.type === "checkbox") {
  payload[field.key] = value === "true";
} else if (field.type === "number") {
  const parsed = Number(value);

  if (!Number.isInteger(parsed) || parsed < 0) {
    throw new Error(`${field.label} must be a non-negative whole number.`);
  }

  payload[field.key] = parsed;
} else if (field.type === "tags") {
          payload[field.key] = value
            .split(",")
            .map((item) => item.trim())
            .filter(Boolean);
        } else if (field.type === "json") {
          payload[field.key] = parseJson(value, field.label);
        }
      });

      const result =
        editing === "new"
          ? await supabase.from(table).insert(payload)
          : await supabase.from(table).update(payload).eq("id", editing);

      if (result.error) throw result.error;

      setEditing(null);
      setValues({});
      setMessage("Changes saved successfully.");
      await load();
    } catch (err) {
      setMessage(
        err instanceof Error ? err.message : "Unable to save changes."
      );
    } finally {
      setBusy(false);
    }
  }

  async function remove(id: string) {
    if (!window.confirm("Delete this record? This cannot be undone.")) {
      return;
    }

    setBusy(true);
    setMessage("");

    try {
      const supabase = createClient();
      const { error } = await supabase
        .from(table)
        .delete()
        .eq("id", id);

      if (error) throw error;

      setMessage("Record deleted.");
      await load();
    } catch (err) {
      setMessage(
        err instanceof Error ? err.message : "Unable to delete record."
      );
    } finally {
      setBusy(false);
    }
  }

  const galleryImages = (() => {
    if (table !== "projects") return [];

    try {
      const parsed = JSON.parse(values.gallery || "[]");
      return Array.isArray(parsed)
        ? parsed.filter((item): item is string => typeof item === "string")
        : [];
    } catch {
      return [];
    }
  })();

  return (
    <div className="admin-manager">
      <div className="admin-manager-head">
        <div>
          <span className="eyebrow">CONTENT MANAGEMENT</span>
          <h1>{title}</h1>
          <p>Create, update and remove website content.</p>
        </div>

        <div className="admin-manager-actions">
          <button
            type="button"
            className="admin-action"
            onClick={() => void load()}
            disabled={busy}
          >
            <RefreshCw size={15} /> Refresh
          </button>

          <button
            type="button"
            className="admin-action primary"
            onClick={startNew}
          >
            <Plus size={16} /> Add new
          </button>
        </div>
      </div>

      {message && <p className="admin-notice">{message}</p>}

      {editing && (
        <form className="admin-edit-form" onSubmit={save}>
          <h2>{editing === "new" ? "Add new record" : "Edit record"}</h2>

          <div className="admin-fields">
            {managerFields.map((field) => {
              const isProject = table === "projects";
              const isProjectImage =
              isProject &&
              ["cover_image", "interface_01", "interface_02"].includes(field.key);
                          const isGallery = isProject && field.key === "gallery";

             if (isProjectImage) {
  const imageKey = field.key as
    | "cover_image"
    | "interface_01"
    | "interface_02";

  return (
    <label key={field.key} className="admin-image-field">
      {field.label}

      <input
        type="file"
        accept="image/*"
        disabled={uploading || busy}
        onChange={(event) => {
          const file = event.target.files?.[0];

          if (file) {
            void uploadProjectImage(imageKey, file);
          }

          event.currentTarget.value = "";
        }}
      />

      {uploading && <span>Uploading image...</span>}

      {values[imageKey] && (
        <div className="admin-cover-preview">
          <img
            src={values[imageKey]}
            alt={`${field.label} preview`}
          />

          <button
            type="button"
            className="admin-action"
            onClick={() => updateValue(imageKey, "")}
          >
            <X size={14} /> Remove image
          </button>
        </div>
      )}
    </label>
  );
}

              if (isGallery) {
                return (
                  <div key={field.key} className="admin-gallery-field">
                    <strong>{field.label}</strong>
                    <p>Upload multiple images for this project&apos;s case study.</p>

                    <label className="admin-gallery-upload">
                      <ImagePlus size={20} />
                      <span>
                        {uploading ? "Uploading..." : "Upload gallery images"}
                      </span>
                      <input
                        type="file"
                        accept="image/*"
                        multiple
                        disabled={uploading || busy}
                        onChange={(event) => {
                          void uploadGallery(event.target.files);
                          event.currentTarget.value = "";
                        }}
                      />
                    </label>

                    {galleryImages.length > 0 ? (
                      <div className="admin-gallery-preview">
                        {galleryImages.map((src, index) => (
                          <div
                            className="admin-gallery-preview-item"
                            key={`${src}-${index}`}
                          >
                            <img
                              src={src}
                              alt={`Gallery image ${index + 1}`}
                            />
                            <span>Image {index + 1}</span>
                            <button
                              type="button"
                              className="admin-icon-action"
                              onClick={() => removeGalleryImage(index)}
                              aria-label={`Remove image ${index + 1}`}
                            >
                              <Trash2 size={15} />
                            </button>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p>No gallery images added yet.</p>
                    )}
                  </div>
                );
              }

              return (
                <label key={field.key}>
                  {field.label}

                  {field.type === "checkbox" ? (
                    <input
                      type="checkbox"
                      checked={values[field.key] === "true"}
                      onChange={(event) =>
                        updateValue(
                          field.key,
                          String(event.target.checked)
                        )
                      }
                    />
                  ) : field.type === "textarea" ||
                    field.type === "json" ? (
                    <textarea
                      required={field.required}
                      rows={field.type === "json" ? 8 : 4}
                      value={values[field.key] || ""}
                      placeholder={
                        field.type === "json"
                          ? 'Example: [{"title":"Design","description":"..."}]'
                          : ""
                      }
                      onChange={(event) =>
                        updateValue(field.key, event.target.value)
                      }
                    />
                  ) : (
                    <input
  required={field.required}
  type={
    field.type === "url"
      ? "url"
      : field.type === "number"
        ? "number"
        : "text"
  }
  min={field.type === "number" ? 0 : undefined}
  step={field.type === "number" ? 1 : undefined}
                      value={values[field.key] || ""}
                      onChange={(event) =>
                        updateValue(field.key, event.target.value)
                      }
                    />
                  )}
                </label>
              );
            })}
          </div>

          <div className="admin-manager-actions">
            <button
              type="button"
              className="admin-action"
              onClick={() => {
                setEditing(null);
                setValues({});
              }}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="admin-action primary"
              disabled={busy || uploading}
            >
              <Upload size={15} /> {busy ? "Saving..." : "Save changes"}
            </button>
          </div>
        </form>
      )}

      <div className="admin-records">
        {busy && rows.length === 0 ? (
          <p>Loading...</p>
        ) : rows.length === 0 ? (
          <p>No records yet. Add your first item.</p>
        ) : (
          rows.map((row) => (
            <div className="admin-record" key={row.id}>
              <div>
                <strong>
                  {String(
                    row.title ||
                      row.client_name ||
                      row.name ||
                      row.question ||
                      row.slug ||
                      row.id
                  )}
                </strong>
                <span>
                  {String(row.slug || row.email || row.status || "")}
                </span>
              </div>

              <div>
                <button
                  type="button"
                  className="admin-action"
                  onClick={() => startEdit(row)}
                >
                  Edit
                </button>

                <button
                  type="button"
                  className="admin-icon-action"
                  onClick={() => void remove(row.id)}
                  aria-label="Delete"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
