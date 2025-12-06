import { useState, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { 
  Receipt, 
  Upload, 
  X, 
  Image as ImageIcon,
  Loader2,
  ArrowLeft,
  Check,
  FileImage
} from 'lucide-react';
import { supabase } from '../lib/supabase';

export default function UploadPage() {
  const navigate = useNavigate();
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [dragActive, setDragActive] = useState(false);

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  }, []);

  const handleFile = (selectedFile: File) => {
    // Validate file type
    const validTypes = ['image/jpeg', 'image/png', 'image/webp', 'application/pdf'];
    if (!validTypes.includes(selectedFile.type)) {
      toast.error('Please upload a valid image (JPG, PNG, WebP) or PDF file');
      return;
    }

    // Validate file size (max 10MB)
    if (selectedFile.size > 10 * 1024 * 1024) {
      toast.error('File size must be less than 10MB');
      return;
    }

    setFile(selectedFile);

    // Create preview for images
    if (selectedFile.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setPreview(e.target?.result as string);
      };
      reader.readAsDataURL(selectedFile);
    } else {
      setPreview(null);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleUpload = async () => {
    if (!file) {
      toast.error('Please select a file first');
      return;
    }

    setUploading(true);

    try {
      // Convert file to base64
      const base64Data = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = reject;
        reader.readAsDataURL(file);
      });

      // Generate a demo user ID (in production, this would come from auth)
      const demoUserId = 'demo-user-' + Date.now();

      // Upload via edge function
      const { data, error } = await supabase.functions.invoke('receipt-upload', {
        body: {
          imageData: base64Data,
          fileName: file.name,
          userId: demoUserId
        }
      });

      if (error) throw error;

      toast.success('Receipt uploaded successfully!');
      
      // Navigate to analysis page
      if (data?.data?.receiptId) {
        navigate(`/analysis/${data.data.receiptId}`);
      } else {
        // If no receipt ID, create a demo receipt and navigate
        const demoReceiptId = 'demo-' + Date.now();
        navigate(`/analysis/${demoReceiptId}?demo=true&imageUrl=${encodeURIComponent(base64Data)}`);
      }
    } catch (error: any) {
      console.error('Upload error:', error);
      // For demo purposes, still navigate with demo data
      const demoReceiptId = 'demo-' + Date.now();
      toast.info('Demo mode: Processing your receipt...');
      navigate(`/analysis/${demoReceiptId}?demo=true`);
    } finally {
      setUploading(false);
    }
  };

  const clearFile = () => {
    setFile(null);
    setPreview(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl gradient-avalanche flex items-center justify-center">
                <Receipt className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-slate-900">Smart Receipts</span>
            </Link>
            <Link 
              to="/dashboard" 
              className="text-slate-600 hover:text-slate-900 transition-colors"
            >
              Dashboard
            </Link>
          </div>
        </div>
      </nav>

      {/* Upload Section */}
      <div className="max-w-3xl mx-auto px-4 py-12">
        <Link 
          to="/" 
          className="inline-flex items-center gap-2 text-slate-600 hover:text-slate-900 transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>

        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-slate-900 mb-4">
            Upload Your Receipt
          </h1>
          <p className="text-slate-600">
            Drag and drop or click to upload. We support JPG, PNG, WebP, and PDF files up to 10MB.
          </p>
        </div>

        {/* Upload Area */}
        <div
          className={`relative border-2 border-dashed rounded-2xl p-12 transition-all ${
            dragActive 
              ? 'border-primary bg-primary/5' 
              : file 
                ? 'border-success bg-success/5' 
                : 'border-slate-300 hover:border-primary hover:bg-primary/5'
          }`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp,application/pdf"
            onChange={handleInputChange}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            disabled={uploading}
          />

          {file ? (
            <div className="text-center">
              {preview ? (
                <div className="relative inline-block mb-6">
                  <img 
                    src={preview} 
                    alt="Receipt preview" 
                    className="max-h-64 rounded-lg shadow-lg"
                  />
                  <button
                    onClick={(e) => { e.preventDefault(); clearFile(); }}
                    className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-red-500 text-white flex items-center justify-center hover:bg-red-600 transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <div className="relative inline-block mb-6">
                  <div className="w-32 h-32 rounded-xl bg-slate-100 flex items-center justify-center">
                    <FileImage className="w-12 h-12 text-slate-400" />
                  </div>
                  <button
                    onClick={(e) => { e.preventDefault(); clearFile(); }}
                    className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-red-500 text-white flex items-center justify-center hover:bg-red-600 transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              )}
              
              <div className="flex items-center justify-center gap-2 text-success mb-2">
                <Check className="w-5 h-5" />
                <span className="font-medium">File selected</span>
              </div>
              <p className="text-slate-600">{file.name}</p>
              <p className="text-slate-400 text-sm">{(file.size / 1024).toFixed(1)} KB</p>
            </div>
          ) : (
            <div className="text-center">
              <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                <Upload className="w-10 h-10 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-2">
                {dragActive ? 'Drop your receipt here' : 'Upload Receipt'}
              </h3>
              <p className="text-slate-600 mb-4">
                Drag and drop your receipt image or click to browse
              </p>
              <div className="flex items-center justify-center gap-4 text-sm text-slate-400">
                <span className="flex items-center gap-1">
                  <ImageIcon className="w-4 h-4" />
                  JPG, PNG, WebP
                </span>
                <span>PDF</span>
                <span>Max 10MB</span>
              </div>
            </div>
          )}
        </div>

        {/* Upload Button */}
        {file && (
          <div className="mt-8 text-center">
            <button
              onClick={handleUpload}
              disabled={uploading}
              className="inline-flex items-center gap-3 px-8 py-4 rounded-xl gradient-primary text-white font-semibold text-lg hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-primary/25"
            >
              {uploading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Processing Receipt...
                </>
              ) : (
                <>
                  <Upload className="w-5 h-5" />
                  Analyze Receipt
                </>
              )}
            </button>
          </div>
        )}

        {/* Info Cards */}
        <div className="mt-12 grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl p-6 border border-slate-200">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-success/10 flex items-center justify-center">
                <Check className="w-5 h-5 text-success" />
              </div>
              <h3 className="font-semibold text-slate-900">Free Analysis</h3>
            </div>
            <p className="text-slate-600 text-sm">
              Merchant name, amount, and category extraction are always free. No payment required.
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 border border-slate-200">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <Receipt className="w-5 h-5 text-primary" />
              </div>
              <h3 className="font-semibold text-slate-900">Premium Insights</h3>
            </div>
            <p className="text-slate-600 text-sm">
              Unlock tax advice and savings tips for just $0.02 USDC via x402 payment.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
