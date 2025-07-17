import React from 'react';
import { ShieldAlert, ShieldCheck, X } from 'lucide-react';

const StatusModal = ({ isOpen, onClose, agent, onConfirm }) => {
    if (!isOpen || !agent) return null;

    const isActive = agent.status === 'Active';
    const newStatus = isActive ? 'Inactive' : 'Active';
    const action = isActive ? 'Block' : 'Unblock';

    const handleConfirm = () => {
        onConfirm(agent.id);
        onClose();
    };

    return (
        <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50">
            <div className="bg-white rounded-lg shadow-xl w-full max-w-md mx-4">
                <div className="flex items-center justify-between p-4 border-b">
                    <h2 className="text-xl font-semibold text-gray-800">{action} Agent</h2>
                    <button onClick={onClose} className="text-gray-500 hover:text-gray-700 cursor-pointer">
                        <X size={20} />
                    </button>
                </div>

                <div className="p-6">
                    <div className="flex items-center justify-center mb-4">
                        <div className={`${isActive ? 'bg-red-100' : 'bg-green-100'} p-3 rounded-full`}>
                            {isActive ? (
                                <ShieldAlert size={30} className="text-red-500" />
                            ) : (
                                <ShieldCheck size={30} className="text-green-500" />
                            )}
                        </div>
                    </div>

                    <h3 className="text-lg font-medium text-center mb-2">
                        {isActive ? 'Block Agent' : 'Unblock Agent'}
                    </h3>

                    <p className="text-gray-600 text-center mb-6">
                        Are you sure you want to {isActive ? 'block' : 'unblock'} <span className="font-semibold">{agent.name}</span>?
                        {isActive && ' This will prevent the agent from accessing the system.'}
                    </p>

                    <div className="flex justify-center space-x-4">
                        <button
                            onClick={onClose}
                            className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-100 cursor-pointer"
                        >
                            Cancel
                        </button>
                        <button
                            onClick={handleConfirm}
                            className={`px-4 py-2 ${isActive ? 'bg-red-500 hover:bg-red-600' : 'bg-green-500 hover:bg-green-600 cursor-pointer'
                                } text-white rounded-lg cursor-pointer`}
                        >
                            {action} Agent
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StatusModal;