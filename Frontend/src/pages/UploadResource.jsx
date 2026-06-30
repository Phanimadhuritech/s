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
        <div className="min-h-screen bg-[#FAF9F6] flex flex-col">
            <Navbar />

            <main className="max-w-3xl mx-auto px-4 pt-28 pb-8 sm:px-6 lg:px-8 flex-1 w-full space-y-6">
                <div>
                    <h1 className="text-2xl sm:text-3xl font-bold text-[#1E293B]">
                        Share Study Resource
                    </h1>
                    <p className="text-xs sm:text-sm text-[#64748B] mt-1 font-semibold">
                        Upload lecture slides, notes, assignments, or cheatsheets to share with other students.
                    </p>
                </div>

                <div className="bg-[#FFFFFF] border border-[#E2E8F0] rounded-2xl p-6 sm:p-8 shadow-md">

                    {error && (
                        <div className="mb-6 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                            <strong>❌ Error:</strong> {error}
                        </div>
                    )}

                    {success && (
                        <div className="mb-6 bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg text-sm">
                            <strong>✅ Success:</strong> {success}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Title Input */}
                        <div>
                            <label htmlFor="title" className="block text-xs font-bold text-[#64748B] uppercase tracking-wider mb-2">
                                Resource Title
                            </label>
                            <input
                                type="text"
                                id="title"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                placeholder="e.g. Midterm 1 Cheatsheet (Algorithms & Data Structures)"
                                disabled={loading}
                                className="w-full px-3.5 py-3 border border-[#E6E4DF] rounded-lg bg-[#FAF9F6] text-[#1E2229] placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0F5A47] focus:border-[#0F5A47] text-sm disabled:opacity-5 transition-colors"
                            />
                        </div>

                        {/* Description Input */}
                        <div>
                            <label htmlFor="description" className="block text-xs font-bold text-[#64748B] uppercase tracking-wider mb-2">
                                Description
                            </label>
                            <textarea
                                id="description"
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                placeholder="Give a brief summary of the contents, topics covered, or class details..."
                                rows="3"
                                disabled={loading}
                                className="w-full px-3.5 py-3 border border-[#E6E4DF] rounded-lg bg-[#FAF9F6] text-[#1E2229] placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0F5A47] focus:border-[#0F5A47] text-sm disabled:opacity-5 transition-colors"
                            />
                        </div>

                        {/* File Upload Methods */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Option A: Direct File Upload */}
                            <div>
                                <label className="block text-xs font-bold text-[#64748B] uppercase tracking-wider mb-2">
                                    Option A: Upload File
                                </label>
                                <div className="flex items-center justify-center w-full">
                                    <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-[#E6E4DF] border-dashed rounded-lg cursor-pointer bg-[#FAF9F6] hover:bg-[#EFF7F4]/65 hover:border-[#0F5A47] transition-colors">
                                        <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                            <span className="text-2xl mb-2">📁</span>
                                            <p className="text-xs text-[#64748B] font-semibold truncate max-w-[200px]">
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
                                <label htmlFor="fileUrl" className="block text-xs font-bold text-[#64748B] uppercase tracking-wider mb-2">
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
                                        className="w-full px-3.5 py-3 border border-[#E6E4DF] rounded-lg bg-[#FAF9F6] text-[#1E2229] placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0F5A47] focus:border-[#0F5A47] text-sm disabled:opacity-30 transition-colors"
                                    />
                                    <p className="text-[11px] text-[#64748B] leading-normal">
                                        Use Option B if your file is larger than 10MB or stored on cloud services like Google Drive, Dropbox, or OneDrive. Make sure permissions are set to public!
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* File Type and Tags Row */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* File Type Selection */}
                            <div>
                                <label htmlFor="fileType" className="block text-xs font-bold text-[#64748B] uppercase tracking-wider mb-2">
                                    File Type / Extension
                                </label>
                                <select
                                    id="fileType"
                                    value={fileType}
                                    onChange={(e) => setFileType(e.target.value)}
                                    disabled={loading}
                                    className="w-full px-3.5 py-3 border border-[#E6E4DF] rounded-lg bg-[#FAF9F6] text-[#1E2229] focus:outline-none focus:ring-2 focus:ring-[#0F5A47] focus:border-[#0F5A47] text-sm cursor-pointer transition-colors"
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
                                <label htmlFor="tags" className="block text-xs font-bold text-[#64748B] uppercase tracking-wider mb-2">
                                    Tags (Comma Separated)
                                </label>
                                <input
                                    type="text"
                                    id="tags"
                                    value={tags}
                                    onChange={(e) => setTags(e.target.value)}
                                    placeholder="e.g. math, cs101, notes, study-guide"
                                    disabled={loading}
                                    className="w-full px-3.5 py-3 border border-[#E6E4DF] rounded-lg bg-[#FAF9F6] text-[#1E2229] placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0F5A47] focus:border-[#0F5A47] text-sm disabled:opacity-5 transition-colors"
                                />
                            </div>
                        </div>

                        {/* Form Submit & Cancel Actions */}
                        <div className="flex items-center justify-end space-x-4 pt-4 border-t border-slate-100">
                            <button
                                type="button"
                                onClick={() => navigate('/resources')}
                                disabled={loading}
                                className="px-4 py-2 border border-[#0F5A47] bg-[#FFFFFF] text-[#0F5A47] hover:bg-[#EFF7F4] rounded-lg text-sm font-bold cursor-pointer disabled:opacity-50 transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                disabled={loading}
                                className="px-5 py-2.5 bg-[#0F5A47] hover:bg-[#0A3E31] text-white rounded-lg text-sm font-bold transition-all shadow-md cursor-pointer disabled:opacity-50 flex items-center gap-2"
                            >
                                {loading ? (
                                    <>
                                        <div className="animate-spin rounded-full h-4 w-4 border-t-2 border-b-2 border-[#FFFFFF]" />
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

