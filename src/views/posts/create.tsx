import { PhotoIcon, XCircleIcon } from '@heroicons/react/24/solid'
import { useState } from 'react'
import axios from 'axios' // Pastikan sudah install axios

export default function PostCreate() {
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    image: null
  })

  const [preview, setPreview] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleFileChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      // Validasi ukuran file (5MB)
      if (file.size > 5 * 1024 * 1024) {
        setError('Ukuran file maksimal 5MB')
        return
      }
      
      setFormData(prev => ({
        ...prev,
        image: file
      }))

      // Create preview
      const reader = new FileReader()
      reader.onloadend = () => {
        setPreview(reader.result)
      }
      reader.readAsDataURL(file)
    }
  }

  const removeImage = () => {
    setFormData(prev => ({
      ...prev,
      image: null
    }))
    setPreview(null)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setSuccess('')

    try {
      // Create FormData untuk mengirim file
      const formDataToSend = new FormData()
      formDataToSend.append('title', formData.title)
      formDataToSend.append('content', formData.content)
      
      if (formData.image) {
        formDataToSend.append('image', formData.image)
      }

      // Konfigurasi axios dengan headers untuk FormData
      const response = await axios.post(
        'http://localhost:8000/api/posts', // Sesuaikan dengan URL API Anda
        formDataToSend,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
            // Jika menggunakan autentikasi, tambahkan token
            // 'Authorization': `Bearer ${token}`
          }
        }
      )

      if (response.data.success) {
        setSuccess('Post berhasil dibuat!')
        // Reset form
        setFormData({
          title: '',
          content: '',
          image: null
        })
        setPreview(null)
      } else {
        setError(response.data.message || 'Gagal membuat post')
      }
    } catch (err) {
      // Handle error response dari Laravel
      if (err.response) {
        // Error dari server (422 validation, 500, dll)
        if (err.response.status === 422) {
          const errors = err.response.data.errors
          const errorMessages = Object.values(errors).flat().join(', ')
          setError(`Validasi gagal: ${errorMessages}`)
        } else {
          setError(err.response.data.message || 'Terjadi kesalahan')
        }
      } else if (err.request) {
        // Request dibuat tapi tidak ada response
        setError('Tidak ada respon dari server. Pastikan backend berjalan.')
      } else {
        // Error lainnya
        setError('Error: ' + err.message)
      }
      
      console.error('Error details:', err)
    } finally {
      setLoading(false)
    }
  }

  const resetForm = () => {
    setFormData({
      title: '',
      content: '',
      image: null
    })
    setPreview(null)
    setError('')
    setSuccess('')
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      {/* Notifikasi */}
      {error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <XCircleIcon className="h-5 w-5 text-red-400" />
            </div>
            <div className="ml-3">
              <p className="text-sm text-red-700">{error}</p>
            </div>
          </div>
        </div>
      )}

      {success && (
        <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <p className="text-sm text-green-700">{success}</p>
            </div>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="bg-white shadow-lg rounded-lg overflow-hidden">
          {/* Header */}
          <div className="px-6 py-4 border-b border-gray-200 bg-gradient-to-r from-blue-50 to-indigo-50">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800">Create New Post</h2>
            <p className="text-gray-600 mt-2 text-sm md:text-base">
              Fill in the details below to create a new post
            </p>
          </div>

          <div className="p-6 space-y-8">
            {/* Title Field */}
            <div>
              <label htmlFor="title" className="block text-sm font-semibold text-gray-900 mb-2">
                Title *
              </label>
              <input
                id="title"
                name="title"
                type="text"
                required
                value={formData.title}
                onChange={handleInputChange}
                placeholder="Enter post title"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-900 placeholder:text-gray-400 text-base transition-colors"
              />
            </div>

            {/* Content Field */}
            <div>
              <label htmlFor="content" className="block text-sm font-semibold text-gray-900 mb-2">
                Content *
              </label>
              <textarea
                id="content"
                name="content"
                required
                rows={8}
                value={formData.content}
                onChange={handleInputChange}
                placeholder="Write your post content here..."
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-900 placeholder:text-gray-400 resize-y min-h-[200px] text-base transition-colors"
              />
              <div className="mt-2 flex justify-between text-sm text-gray-500">
                <span>Markdown is supported</span>
                <span>{formData.content.length} characters</span>
              </div>
            </div>

            {/* Image Upload Field */}
            <div>
              <label htmlFor="image" className="block text-sm font-semibold text-gray-900 mb-2">
                Featured Image
              </label>
              
              {preview ? (
                <div className="relative">
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-4">
                    <div className="flex flex-col md:flex-row items-center gap-6">
                      <div className="relative">
                        <img 
                          src={preview} 
                          alt="Preview" 
                          className="w-40 h-40 object-cover rounded-lg shadow-md"
                        />
                        <button
                          type="button"
                          onClick={removeImage}
                          className="absolute -top-2 -right-2 p-1 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors"
                        >
                          <XCircleIcon className="h-6 w-6" />
                        </button>
                      </div>
                      <div className="flex-1">
                        <p className="text-gray-700 mb-2">Image preview:</p>
                        <button
                          type="button"
                          onClick={() => document.getElementById('file-input').click()}
                          className="px-4 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 text-sm font-medium transition-colors"
                        >
                          Change Image
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-400 transition-colors cursor-pointer"
                     onClick={() => document.getElementById('file-input').click()}>
                  <div className="flex flex-col items-center">
                    <PhotoIcon className="h-16 w-16 text-gray-300 mb-4" />
                    <div className="space-y-2">
                      <p className="text-gray-600 font-medium">
                        Click to upload or drag and drop
                      </p>
                      <p className="text-sm text-gray-500">
                        PNG, JPG, GIF up to 5MB
                      </p>
                      <button
                        type="button"
                        className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm font-medium transition-colors"
                      >
                        Browse Files
                      </button>
                    </div>
                  </div>
                </div>
              )}
              
              <input
                id="file-input"
                name="image"
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />
              
              <p className="mt-3 text-sm text-gray-500">
                Recommended size: 1200x630 pixels. Maximum file size: 5MB.
              </p>
            </div>

            {/* Form Actions */}
            <div className="pt-6 border-t border-gray-200">
              <div className="flex flex-col sm:flex-row justify-end gap-4">
                <button
                  type="button"
                  onClick={resetForm}
                  className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium transition-colors w-full sm:w-auto"
                  disabled={loading}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:from-blue-700 hover:to-indigo-700 font-medium shadow-md hover:shadow-lg transition-all w-full sm:w-auto disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <span className="flex items-center justify-center">
                      <svg className="animate-spin h-5 w-5 mr-2 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Processing...
                    </span>
                  ) : (
                    'Create Post'
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </form>

      {/* Preview Section */}
      {/* ... (sisa kode preview tetap sama) ... */}
    </div>
  )
}