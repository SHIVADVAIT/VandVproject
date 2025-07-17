import React, { useState, useEffect ,useCallback} from 'react';
import { Code, Key, Globe, Lock, Copy, CheckCircle, Settings, Book, Zap, Shield, RefreshCw } from 'lucide-react';
import { apiCall } from '../services/authService';
import {getUserDataFromToken} from "../utils/userDetails"
const DeveloperTool = () => {
  const [copiedText, setCopiedText] = useState('');
  const [apiCredentials, setApiCredentials] = useState({
    apiKey: "",
    apiPassword: ""
  });
  const [credentialsGenerated, setCredentialsGenerated] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isChecking, setIsChecking] = useState(true);
  const [apiUrl,setapiUrl] = useState("")



  // Check if credentials exist
  const checkCredentials = async () => {

    let {adminId,userId} =getUserDataFromToken()
    try {
      setIsChecking(true);
      const response = await apiCall({
        endpoint: "api/developer/check-credentials",
        method: 'POST',
        payload: {adminId:adminId,userId:userId}
      });

      if (response.success && response.data) {
        setApiCredentials({
          apiKey: response.data.apiKey || "",
          apiPassword: response.data.apiPassword || ""
        });
        setapiUrl(response.data.api_url)
        setCredentialsGenerated(response.data.apiKey && response.data.apiPassword);
      }
    } catch (error) {
      console.error('Failed to check credentials:', error);
    } finally {
      setIsChecking(false);
    }
  };

  // Generate new credentials
  const generateCredentials = async () => {

     let {adminId,userId} =getUserDataFromToken()
    try {
      setIsGenerating(true);
      const response = await apiCall({
        endpoint: "api/developer/generate-credentials",
        method: 'POST',
        payload: {adminId:adminId,userId:userId}
      });

      if (response.success && response.data) {
        setApiCredentials({
          apiKey: response.data.apiKey,
          apiPassword: response.data.apiPassword
        });
        setCredentialsGenerated(true);
      }
    } catch (error) {
      console.error('Failed to generate credentials:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  // Check credentials on component mount
  useEffect(() => {
    checkCredentials();
  }, []);

  const copyToClipboard = (text, type) => {
    navigator.clipboard.writeText(text);
    setCopiedText(type);
    setTimeout(() => setCopiedText(''), 2000);
  };

  const urlApiExample = `${apiUrl}?api_key=xxxxxxxxxxxx&pass=xxxxxxxxx&empid=xxxxxx&AgentNo=xxxxxxxxx&CustomerNo=xxxxxxxxx`;
  
  const jsonApiExample = {
    "api_key": "XXXXXXXXXX",
    "pass": "XXXXXXXX",
    "AgentNo": "91XXXXXXXX",
    "CustomerNo": "91XXXXXXXXX",
    "empid": "XXXXXXXXXX"
  };

  const balanceCheckApi = `https://easygovoice.com/check_balance?api_key=xxxxxxxxxx&pass=xxxxxxxx`;

  return (
    <div className="max-w-6xl mx-auto min-h-screen pt-2 pb-12 px-4">
      {/* Header Section */}
      <div className="flex items-center mb-8">
        <div className="p-3 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 text-white mr-4">
          <Code size={28} />
        </div>
        <div>
          <h1 className="text-[20px] font-bold text-gray-800">Developer Tools</h1>
          <p className="text-gray-600 mt-1">Integrate voice calling capabilities into your applications</p>
        </div>
      </div>

      {/* API Introduction Section */}
      <div className="bg-gradient-to-br from-blue-50 to-indigo-100 rounded-xl p-8 mb-8 border border-blue-200">
        <div className="flex items-start">
          <div className="p-2 rounded-lg bg-blue-500 text-white mr-6 flex-shrink-0">
            <Globe size={22} />
          </div>
          <div>
            <h2 className="text-[18px] font-bold text-gray-800 mb-4 flex items-center">
              <Zap className="mr-2 text-blue-500" size={24} />
              Send Request HTTP / HTTPS API
            </h2>
            <div className="text-gray-700 leading-relaxed mb-6">
              <p className="mb-4 text-[12px]">
                API, An Abbreviation of <strong>Application Programme Interface</strong>, is a set of routines, protocols and tools for building software applications. Calling API allows application developers to integrate on their application and send the request to all the numbers at one shot without login to their voice panel.
              </p>
            </div>
            
            {/* API Credentials */}
            <div className="bg-white rounded-lg p-6 border border-blue-200 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                <Key className="mr-2 text-blue-500" size={20} />
                Your API Credentials
              </h3>
              
              {isChecking ? (
                <div className="flex items-center justify-center py-8">
                  <RefreshCw className="animate-spin mr-2 text-blue-500" size={20} />
                  <span className="text-gray-600">Checking credentials...</span>
                </div>
              ) : !credentialsGenerated ? (
                <div className="text-center py-8">
                  <div className="mb-4">
                    <Lock className="mx-auto text-gray-400 mb-2" size={48} />
                    <p className="text-gray-600 mb-4">No API credentials found. Generate your credentials to get started.</p>
                  </div>
                  <button
                    onClick={generateCredentials}
                    disabled={isGenerating}
                    className="bg-blue-500 hover:bg-blue-600 disabled:bg-blue-300 text-white px-6 py-3 rounded-lg font-medium flex items-center mx-auto transition-colors"
                  >
                    {isGenerating ? (
                      <>
                        <RefreshCw className="animate-spin mr-2" size={18} />
                        Generating...
                      </>
                    ) : (
                      <>
                        <Key className="mr-2" size={18} />
                        Generate API Credentials
                      </>
                    )}
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-gray-50 rounded-lg p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <label className="text-sm font-medium text-gray-600">API Key</label>
                          <div className="text-lg font-mono text-gray-800 mt-1">{apiCredentials.apiKey}</div>
                        </div>
                        <button
                          onClick={() => copyToClipboard(apiCredentials.apiKey, 'apiKey')}
                          className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
                        >
                          {copiedText === 'apiKey' ? 
                            <CheckCircle size={18} className="text-green-500" /> : 
                            <Copy size={18} className="text-gray-500" />
                          }
                        </button>
                      </div>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <label className="text-sm font-medium text-gray-600">API Password</label>
                          <div className="text-lg font-mono text-gray-800 mt-1">{apiCredentials.apiPassword}</div>
                        </div>
                        <button
                          onClick={() => copyToClipboard(apiCredentials.apiPassword, 'apiPassword')}
                          className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
                        >
                          {copiedText === 'apiPassword' ? 
                            <CheckCircle size={18} className="text-green-500" /> : 
                            <Copy size={18} className="text-gray-500" />
                          }
                        </button>
                      </div>
                    </div>
                  </div>
                  
               
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* API Documentation Section */}
      <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden mb-8">
        <div className="bg-gradient-to-r from-gray-800 to-gray-700 px-8 py-6">
          <h2 className="text-[20px] font-bold text-white flex items-center">
            <Book className="mr-3" size={28} />
            API Documentation
          </h2>
          <p className="text-gray-300 mt-2 text-[15px]">Complete reference for integrating our voice API</p>
        </div>

        <div className="p-8 space-y-8">
          {/* URL API Section */}
          <div className="border-l-4 border-blue-500 pl-6">
            <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
              <Globe className="mr-2 text-blue-500" size={20} />
              URL API
            </h3>
            <div className="bg-gray-50 rounded-lg p-4 border">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-600">GET Request URL</span>
                <button
                  onClick={() => copyToClipboard(urlApiExample, 'urlApi')}
                  className="p-1 hover:bg-gray-200 rounded transition-colors"
                >
                  {copiedText === 'urlApi' ? 
                    <CheckCircle size={16} className="text-green-500" /> : 
                    <Copy size={16} className="text-gray-500" />
                  }
                </button>
              </div>
              <code className="text-sm text-gray-800 font-mono break-all">
                {urlApiExample}
              </code>
            </div>
          </div>

          {/* JSON API Section */}
          <div className="border-l-4 border-green-500 pl-6">
            <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
              <Settings className="mr-2 text-green-500" size={20} />
              JSON API
            </h3>
            <div className="space-y-4">
              <div className="bg-gray-50 rounded-lg p-4 border">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-600">POST URL</span>
                  <button
                    onClick={() => copyToClipboard(`${apiUrl}/csc_json_api', 'jsonUrl`)}
                    className="p-1 hover:bg-gray-200 rounded transition-colors"
                  >
                    {copiedText === 'jsonUrl' ? 
                      <CheckCircle size={16} className="text-green-500" /> : 
                      <Copy size={16} className="text-gray-500" />
                    }
                  </button>
                </div>
                <code className="text-sm text-gray-800 font-mono">
                  {apiUrl}/csc_json_api
                </code>
              </div>
              
              <div className="bg-gray-50 rounded-lg p-4 border">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-600">Sample POST Request</span>
                  <button
                    onClick={() => copyToClipboard(JSON.stringify(jsonApiExample, null, 2), 'jsonSample')}
                    className="p-1 hover:bg-gray-200 rounded transition-colors"
                  >
                    {copiedText === 'jsonSample' ? 
                      <CheckCircle size={16} className="text-green-500" /> : 
                      <Copy size={16} className="text-gray-500" />
                    }
                  </button>
                </div>
                <pre className="text-sm text-gray-800 font-mono overflow-x-auto">
{JSON.stringify(jsonApiExample, null, 2)}
                </pre>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Security Notice */}
      <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-xl p-6">
        <div className="flex items-start">
          <div className="p-2 rounded-lg bg-amber-500 text-white mr-4 flex-shrink-0">
            <Lock size={20} />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-amber-800 mb-2">Security Notice</h3>
            <p className="text-amber-700">
              Keep your API credentials secure and never expose them in client-side code. Always use HTTPS for API requests and implement proper authentication in your applications.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeveloperTool;