"use client"

import { ChangeEvent, FormEvent, useEffect, useState, useRef } from "react"

type ProfileResponse = {
  success?: boolean
  error?: string
  profile?: {
    id: number
    name: string
    email: string
    age: number | null
    birthDate: string | null
    phone: string | null
    nationalCode: string | null
    profileImageUrl: string | null
  }
}

export default function AccountPage() {
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [message, setMessage] = useState("")
  const [error, setError] = useState("")

  const [form, setForm] = useState({
    name: "",
    email: "",
    age: "",
    birthDate: "",
    phone: "",
    nationalCode: "",
    profileImageUrl: "",
  })

  const fileInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    async function loadProfile() {
      try {
        setLoading(true)
        setError("")

        const res = await fetch("/api/profile/profile", {
          method: "GET",
          credentials: "include",
          cache: "no-store",
        })

        const data = (await res.json()) as ProfileResponse

        if (!res.ok || !data.success || !data.profile) {
          throw new Error(data.error || "Failed to load profile.")
        }

        setForm({
          name: data.profile.name || "",
          email: data.profile.email || "",
          age: data.profile.age?.toString() || "",
          birthDate: data.profile.birthDate
            ? String(data.profile.birthDate).slice(0, 10)
            : "",
          phone: data.profile.phone || "",
          nationalCode: data.profile.nationalCode || "",
          profileImageUrl: data.profile.profileImageUrl || "",
        })
      } catch (error) {
        setError(
          error instanceof Error ? error.message : "Failed to load profile."
        )
      } finally {
        setLoading(false)
      }
    }

    loadProfile()
  }, [])

  function updateField(field: string, value: string) {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  async function handleUpload(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    if (!file) return

    try {
      setUploading(true)
      setError("")
      setMessage("")

      const formData = new FormData()
      formData.append("file", file)

      const res = await fetch("/api/profile/upload-profile-image", {
        method: "POST",
        body: formData,
        credentials: "include",
      })

      const data = await res.json()

      if (!res.ok || !data.success) {
        throw new Error(data.error || "Upload failed.")
      }

      setForm((prev) => ({
        ...prev,
        profileImageUrl: data.url,
      }))

      setMessage("Profile image uploaded successfully.")
    } catch (error) {
      setError(error instanceof Error ? error.message : "Upload failed.")
    } finally {
      setUploading(false)
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    try {
      setSaving(true)
      setError("")
      setMessage("")

      const res = await fetch("/api/profile/profile", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          name: form.name,
          age: form.age ? Number(form.age) : null,
          birthDate: form.birthDate || null,
          phone: form.phone || null,
          nationalCode: form.nationalCode || null,
          profileImageUrl: form.profileImageUrl || null,
        }),
      })

      const data = await res.json()

      if (!res.ok || !data.success) {
        throw new Error(data.error || "Failed to save profile.")
      }

      setMessage("Profile updated successfully.")
    } catch (error) {
      setError(error instanceof Error ? error.message : "Failed to save profile.")
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return <main className="p-8">Loading...</main>
  }

  return (
    <main className="mx-auto max-w-2xl p-6">
      <h1 className="mb-6 text-2xl font-bold">Edit Account</h1>

      <form onSubmit={handleSubmit} className="space-y-5">
        
        {/* بخش آپلود جدید */}
        <div className="space-y-3 pb-4 border-b">
          <label className="block text-sm font-medium">Profile Image</label>
          <div className="flex items-center gap-4">
            <div className="h-20 w-20 rounded-full border bg-gray-100 overflow-hidden">
              {form.profileImageUrl ? (
                <img src={form.profileImageUrl} alt="Profile" className="h-full w-full object-cover" />
              ) : (
                <div className="h-full w-full flex items-center justify-center text-gray-400">Empty</div>
              )}
            </div>
            
            <input
              type="file"
              ref={fileInputRef}
              className="hidden"
              accept="image/*"
              onChange={handleUpload}
            />
            <button
              type="button"
              disabled={uploading}
              onClick={() => fileInputRef.current?.click()}
              className="rounded-md border px-4 py-2 text-sm hover:bg-gray-50 disabled:opacity-50"
            >
              {uploading ? "Uploading..." : "Change Image"}
            </button>
          </div>
          {error && !uploading ? <p className="text-sm text-red-600">{error}</p> : null}
          {message && !uploading ? <p className="text-sm text-green-600">{message}</p> : null}
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium">Name</label>
          <input
            value={form.name}
            onChange={(e) => updateField("name", e.target.value)}
            className="w-full rounded-md border px-3 py-2"
            required
          />
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium">Email</label>
          <input
            value={form.email}
            className="w-full rounded-md border px-3 py-2"
            disabled
          />
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium">Age</label>
          <input
            type="number"
            value={form.age}
            onChange={(e) => updateField("age", e.target.value)}
            className="w-full rounded-md border px-3 py-2"
          />
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium">Birth Date</label>
          <input
            type="date"
            value={form.birthDate}
            onChange={(e) => updateField("birthDate", e.target.value)}
            className="w-full rounded-md border px-3 py-2"
          />
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium">Mobile Number</label>
          <input
            value={form.phone}
            onChange={(e) => updateField("phone", e.target.value)}
            className="w-full rounded-md border px-3 py-2"
            placeholder="09123456789"
          />
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium">National Code</label>
          <input
            value={form.nationalCode}
            onChange={(e) => updateField("nationalCode", e.target.value)}
            className="w-full rounded-md border px-3 py-2"
            placeholder="1234567890"
          />
        </div>


        {error && !uploading ? <p className="text-sm text-red-600">{error}</p> : null}
        {message && !uploading ? <p className="text-sm text-green-600">{message}</p> : null}

        <button
          type="submit"
          disabled={saving}
          className="rounded-md bg-black px-4 py-2 text-white disabled:opacity-60"
        >
          {saving ? "Saving..." : "Save Changes"}
        </button>
      </form>
    </main>
  )
}
