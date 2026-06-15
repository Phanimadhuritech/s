import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { uploadResource } from '../api/resourceApi';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

/**
 * UploadResource Component
 * Form page to upload/publish study notes or guides.
 * Supports file input uploads or custom file URL references.
 */
const UploadResource = () => {
    const navigate = useNavigate();

    // Form inputs
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [fileType, setFileType] = useState('pdf');
    const [tags, setTags] = useState('');
    const [fileUrl, setFileUrl] = useState('');
    const [localFile, setLocalFile] = useState(null);

    // UI feedback states
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setLocalFile(file);

            // Automatically try to extract fileType based on file extension
            const extension = file.name.split('.').pop()?.toLowerCase();
            if (['pdf', 'docx', 'doc', 'txt', 'png', 'jpg', 'jpeg', 'webp', 'zip', 'rar'].includes(extension)) {
                setFileType(extension);
            }
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        // Basic client validation
        if (!title.trim()) {
            setError('Please enter a descriptive title.');
            return;
        }

        if (!localFile && !fileUrl.trim()) {
            setError('Please upload a local file or specify a file URL link.');
            return;
        }

        setLoading(true);

        try {
            // Prepare payload
            // If localFile exists, use FormData to send binary multipart data
            let payload;
            if (localFile) {
                const formData = new FormData();
                formData.append('title', title.trim());
                formData.append('description', description.trim());
                formData.append('fileType', fileType);
                formData.append('file', localFile);

                // Parse comma tags
                const tagsArray = tags.split(',')
                    .map(t => t.trim().replace('#', ''))
                    .filter(t => t.length > 0);

                tagsArray.forEach(tag => formData.append('tags[]', tag));
                payload = formData;
            } else {
                // Parse tags comma-list
                const tagsArray = tags.split(',')
                    .map(t => t.trim().replace('#', ''))
                    .filter(t => t.length > 0);

                payload = {
                    title: title.trim(),
                    description: description.trim(),
                    fileType,
                    fileUrl: fileUrl.trim(),
                    tags: tagsArray
                };
            }

            await uploadResource(payload);
            setSuccess('Resource uploaded successfully! Redirecting...');

            setTimeout(() => {
                navigate('/resources');
            }, 1500);

        } catch (err) {
            console.error('Upload failed:', err);
            setError(err.message || err.error || 'Failed to publish resource. Check size limits.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#DCE3EB] flex flex-col">
            <Navbar />

            <main className="max-w-3xl mx-auto px-4 pt-28 pb-8 sm:px-6 lg:px-8 flex-1 w-full space-y-6">
                <div>
                    <h1 className="text-2xl sm:text-3xl font-bold text-[#8CA88C]">
                        Share Study Resource
                    </h1>
                    <p className="text-xs sm:text-sm text-[#8CA88C] mt-1">
                        Upload lecture slides, notes, assignments, or cheatsheets to share with other students.
                    </p>
                </div>

                <div className="bg-[#2D3748] border border-[#8CA88C] rounded-2xl p-6 sm:p-8 shadow-xl">

                    {error && (
                        <div className="mb-6 bg-[#2D3748]/40 border border-[#2D3748]/80 text-[#E6E6E6] px-4 py-3 rounded-lg text-sm">
                            <strong>❌ Error:</strong> {error}
                        </div>
                    )}

                    {success && (
                        <div className="mb-6 bg-[#8CA88C]/40 border border-[#8CA88C]/80 text-[#FAFAF8] px-4 py-3 rounded-lg text-sm">
                            <strong>✅ Success:</strong> {success}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Title Input */}
                        <div>
                            <label htmlFor="title" className="block text-xs font-semibold text-[#8CA88C] uppercase tracking-wider mb-2">
                                Resource Title
                            </label>
                            <input
                                type="text"
                                id="title"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                placeholder="e.g. Midterm 1 Cheatsheet (Algorithms & Data Structures)"
                                disabled={loading}
                                className="w-full px-3.5 py-3 border border-[#8CA88C] rounded-lg bg-[#FAFAF8] text-[#2D3748] placeholder-[#8CA88C] focus:outline-none focus:ring-2 focus:ring-[#8CA88C] focus:border-[#8CA88C] text-sm disabled:opacity-5 transition-colors"
                            />
                        </div>

                        {/* Description Input */}
                        <div>
                            <label htmlFor="description" className="block text-xs font-semibold text-[#8CA88C] uppercase tracking-wider mb-2">
                                Description
                            </label>
                            <textarea
                                id="description"
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                placeholder="Give a brief summary of the contents, topics covered, or class details..."
                                rows="3"
                                disabled={loading}
                                className="w-full px-3.5 py-3 border border-[#8CA88C] rounded-lg bg-[#FAFAF8] text-[#2D3748] placeholder-[#8CA88C] focus:outline-none focus:ring-2 focus:ring-[#8CA88C] focus:border-[#8CA88C] text-sm disabled:opacity-5 transition-colors"
                            />
                        </div>

                        {/* File Upload Methods */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Option A: Direct File Upload */}
                            <div>
                                <label className="block text-xs font-semibold text-[#8CA88C] uppercase tracking-wider mb-2">
                                    Option A: Upload File
                                </label>
                                <div className="flex items-center justify-center w-full">
                                    <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-[#8CA88C] border-dashed rounded-lg cursor-pointer bg-[#FAFAF8] hover:bg-[#FAFAF8]/80 hover:border-[#8CA88C] transition-colors">
                                        <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                            <span className="text-2xl mb-2">📁</span>
                                            <p className="text-xs text-[#8CA88C] font-semibold truncate max-w-[200px]">
                                                {localFile ? localFile.name : 'Select local file'}
                                            </p>
                                        </div>
                                        <input
                                            type="file"
                                            className="hidden"
                                            onChange={handleFileChange}
                                            disabled={loading}
                                        />
                                    </label>
                                </div>
                            </div>

                            {/* Option B: External File Link */}
                            <div>
                                <label htmlFor="fileUrl" className="block text-xs font-semibold text-[#8CA88C] uppercase tracking-wider mb-2">
                                    Option B: External File Link
                                </label>
                                <div className="h-32 flex flex-col justify-between">
                                    <input
                                        type="url"
                                        id="fileUrl"
                                        value={fileUrl}
                                        onChange={(e) => {
                                            setFileUrl(e.target.value);
                                            if (e.target.value) setLocalFile(null); // URL clears local file
                                        }}
                                        placeholder="e.g. https://drive.google.com/..."
                                        disabled={loading || !!localFile}
                                        className="w-full px-3.5 py-3 border border-[#8CA88C] rounded-lg bg-[#FAFAF8] text-[#2D3748] placeholder-[#8CA88C] focus:outline-none focus:ring-2 focus:ring-[#8CA88C] focus:border-[#8CA88C] text-sm disabled:opacity-30 transition-colors"
                                    />
                                    <p className="text-[11px] text-[#8CA88C] leading-normal">
                                        Use Option B if your file is larger than 10MB or stored on cloud services like Google Drive, Dropbox, or OneDrive. Make sure permissions are set to public!
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* File Type and Tags Row */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* File Type Selection */}
                            <div>
                                <label htmlFor="fileType" className="block text-xs font-semibold text-[#8CA88C] uppercase tracking-wider mb-2">
                                    File Type / Extension
                                </label>
                                <select
                                    id="fileType"
                                    value={fileType}
                                    onChange={(e) => setFileType(e.target.value)}
                                    disabled={loading}
                                    className="w-full px-3.5 py-3 border border-[#8CA88C] rounded-lg bg-[#FAFAF8] text-[#2D3748] focus:outline-none focus:ring-2 focus:ring-[#8CA88C] focus:border-[#8CA88C] text-sm cursor-pointer transition-colors"
                                >
                                    <option value="pdf">PDF Document</option>
                                    <option value="docx">Word/Txt Document</option>
                                    <option value="png">PNG/JPG Image</option>
                                    <option value="zip">ZIP/RAR Archive</option>
                                    <option value="code">Source Code / Text</option>
                                </select>
                            </div>

                            {/* Tags Input */}
                            <div>
                                <label htmlFor="tags" className="block text-xs font-semibold text-[#8CA88C] uppercase tracking-wider mb-2">
                                    Tags (Comma Separated)
                                </label>
                                <input
                                    type="text"
                                    id="tags"
                                    value={tags}
                                    onChange={(e) => setTags(e.target.value)}
                                    placeholder="e.g. math, cs101, notes, study-guide"
                                    disabled={loading}
                                    className="w-full px-3.5 py-3 border border-[#8CA88C] rounded-lg bg-[#FAFAF8] text-[#2D3748] placeholder-[#8CA88C] focus:outline-none focus:ring-2 focus:ring-[#8CA88C] focus:border-[#8CA88C] text-sm disabled:opacity-5 transition-colors"
                                />
                            </div>
                        </div>

                        {/* Form Submit & Cancel Actions */}
                        <div className="flex items-center justify-end space-x-4 pt-4 border-t border-[#8CA88C]/80">
                            <button
                                type="button"
                                onClick={() => navigate('/resources')}
                                disabled={loading}
                                className="px-4 py-2 border border-[#8CA88C] hover:border-[#E6E6E6] hover:bg-[#8CA88C] text-[#E6E6E6] rounded-lg text-sm font-semibold transition-all cursor-pointer disabled:opacity-50"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                disabled={loading}
                                className="px-5 py-2.5 bg-[#8CA88C] hover:bg-[#2D3748] text-[#FAFAF8] rounded-lg text-sm font-semibold transition-all shadow-md shadow-[#FAFAF8]/10 cursor-pointer disabled:opacity-50 flex items-center gap-2"
                            >
                                {loading ? (
                                    <>
                                        <div className="animate-spin rounded-full h-4 w-4 border-t-2 border-b-2 border-[#FAFAF8]" />
                                        <span>Uploading...</span>
                                    </>
                                ) : (
                                    'Upload Resource'
                                )}
                            </button>
                        </div>
                    </form>
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default UploadResource;

