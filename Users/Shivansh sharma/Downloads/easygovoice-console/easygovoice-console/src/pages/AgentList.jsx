import React, { useState, useEffect } from 'react';
import { Users, Search, Download, Edit, Trash2, ShieldAlert, ShieldCheck, ChevronDown, ChevronUp, ChevronLeft, ChevronRight } from 'lucide-react';
import EditAgentModal from '../Components/Modals/EditAgentModal';
import DeleteModal from '../Components/Modals/DeleteModal';
import StatusModal from '../Components/Modals/StatusModal';


const AgentList = () => {
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [statusModalOpen, setStatusModalOpen] = useState(false);
  const [selectedAgent, setSelectedAgent] = useState(null);
  const initialAgents = [
    { id: 'AG001', name: 'John Smith', mobile: '+1 (555) 123-4567', type: 'Support Agent', status: 'Active' },
    { id: 'AG002', name: 'Emily Davis', mobile: '+1 (555) 234-5678', type: 'Technical Support', status: 'Active' },
    { id: 'AG003', name: 'Michael Chen', mobile: '+1 (555) 345-6789', type: 'Customer Service', status: 'Active' },
    { id: 'AG004', name: 'Sarah Johnson', mobile: '+1 (555) 456-7890', type: 'Support Agent', status: 'Inactive' },
    { id: 'AG005', name: 'David Wilson', mobile: '+1 (555) 567-8901', type: 'Technical Support', status: 'Active' },
    { id: 'AG006', name: 'Jennifer Lee', mobile: '+1 (555) 678-9012', type: 'Customer Service', status: 'Active' },
    { id: 'AG007', name: 'Robert Brown', mobile: '+1 (555) 789-0123', type: 'Support Agent', status: 'Inactive' },
    { id: 'AG008', name: 'Lisa Garcia', mobile: '+1 (555) 890-1234', type: 'Technical Support', status: 'Active' },
    { id: 'AG009', name: 'James Taylor', mobile: '+1 (555) 901-2345', type: 'Customer Service', status: 'Active' },
    { id: 'AG010', name: 'Amanda Martinez', mobile: '+1 (555) 012-3456', type: 'Support Agent', status: 'Active' },
    { id: 'AG011', name: 'Daniel Thompson', mobile: '+1 (555) 987-6543', type: 'Technical Support', status: 'Active' },
    { id: 'AG012', name: 'Michelle Rodriguez', mobile: '+1 (555) 876-5432', type: 'Customer Service', status: 'Inactive' },
    { id: 'AG013', name: 'Kevin Patel', mobile: '+1 (555) 765-4321', type: 'Support Agent', status: 'Active' },
    { id: 'AG014', name: 'Rachel Kim', mobile: '+1 (555) 654-3210', type: 'Technical Support', status: 'Active' },
    { id: 'AG015', name: 'Thomas Walker', mobile: '+1 (555) 543-2109', type: 'Customer Service', status: 'Inactive' },
    { id: 'AG016', name: 'Jessica White', mobile: '+1 (555) 432-1098', type: 'Support Agent', status: 'Active' },
    { id: 'AG017', name: 'Christopher Jackson', mobile: '+1 (555) 321-0987', type: 'Technical Support', status: 'Active' },
    { id: 'AG018', name: 'Stephanie Harris', mobile: '+1 (555) 210-9876', type: 'Customer Service', status: 'Active' },
    { id: 'AG019', name: 'Matthew Clark', mobile: '+1 (555) 109-8765', type: 'Support Agent', status: 'Inactive' },
    { id: 'AG020', name: 'Olivia Scott', mobile: '+1 (555) 098-7654', type: 'Technical Support', status: 'Active' },
  ];
  const [agents, setAgents] = useState(initialAgents);
  const [filteredAgents, setFilteredAgents] = useState(initialAgents);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [sortConfig, setSortConfig] = useState({ key: 'id', direction: 'ascending' });


  useEffect(() => {
    const results = agents.filter(agent =>
      agent.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      agent.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      agent.mobile.toLowerCase().includes(searchTerm.toLowerCase()) ||
      agent.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
      agent.status.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredAgents(results);
    setCurrentPage(1);
  }, [searchTerm, agents]);

  const requestSort = (key) => {
    let direction = 'ascending';
    if (sortConfig.key === key && sortConfig.direction === 'ascending') {
      direction = 'descending';
    }
    setSortConfig({ key, direction });

    setFilteredAgents(prev => {
      const sortedData = [...prev].sort((a, b) => {
        if (a[key] < b[key]) {
          return direction === 'ascending' ? -1 : 1;
        }
        if (a[key] > b[key]) {
          return direction === 'ascending' ? 1 : -1;
        }
        return 0;
      });
      return sortedData;
    });
  };

  const handleEdit = (id) => {
    const agent = agents.find(a => a.id === id);
    setSelectedAgent(agent);
    setEditModalOpen(true);
  };

  const handleDelete = (id) => {
    const agent = agents.find(a => a.id === id);
    setSelectedAgent(agent);
    setDeleteModalOpen(true);
  };

  const handleStatusChange = (id) => {
    const agent = agents.find(a => a.id === id);
    setSelectedAgent(agent);
    setStatusModalOpen(true);
  };
  const handleSaveEdit = (updatedAgent) => {
    setAgents(prev => prev.map(agent =>
      agent.id === updatedAgent.id ? updatedAgent : agent
    ));
  };

  const confirmDelete = (id) => {
    setAgents(prev => prev.filter(agent => agent.id !== id));
  };

  const confirmStatusChange = (id) => {
    setAgents(prev => prev.map(agent => {
      if (agent.id === id) {
        return {
          ...agent,
          status: agent.status === 'Active' ? 'Inactive' : 'Active'
        };
      }
      return agent;
    }));
  };



  // Pagination calculation
  const indexOfLastAgent = currentPage * rowsPerPage;
  const indexOfFirstAgent = indexOfLastAgent - rowsPerPage;
  const currentAgents = filteredAgents.slice(indexOfFirstAgent, indexOfLastAgent);
  const totalPages = Math.ceil(filteredAgents.length / rowsPerPage);


  const exportToExcel = () => {
    console.log('Exporting to Excel');
    alert('Excel export feature would be implemented here');
  };

  const getSortIcon = (key) => {
    if (sortConfig.key === key) {
      return sortConfig.direction === 'ascending' ? <ChevronUp size={16} /> : <ChevronDown size={16} />;
    }
    return null;
  };

  return (
    <div className="max-w-7xl mx-auto min-h-screen pt-2 pb-12 px-4">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
        <div className="flex items-center mb-4 sm:mb-0">
          <div className="p-2 rounded-full bg-blue-100 text-blue-500 mr-3">
            <Users size={24} />
          </div>
          <h1 className="text-2xl font-semibold text-gray-800">Agent List</h1>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">

          <div className="relative flex-grow sm:w-64">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search size={18} className="text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search agents..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
          <button
            onClick={exportToExcel}
            className="flex items-center justify-center px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors cursor-pointer"
          >
            <Download size={18} className="mr-2" />
            Export Excel
          </button>
        </div>
      </div>

      {/* Table section */}
      <div className="bg-white rounded-lg shadow-md border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50 sticky top-0">
              <tr>
                <th scope="col" className="px-6 py-5 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer" onClick={() => requestSort('id')}>
                  <div className="flex items-center">
                    User ID
                    {getSortIcon('id')}
                  </div>
                </th>
                <th scope="col" className="px-6 py-5 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer" onClick={() => requestSort('name')}>
                  <div className="flex items-center">
                    Name
                    {getSortIcon('name')}
                  </div>
                </th>
                <th scope="col" className="px-6 py-5 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer" onClick={() => requestSort('mobile')}>
                  <div className="flex items-center">
                    Mobile
                    {getSortIcon('mobile')}
                  </div>
                </th>
                <th scope="col" className="px-6 py-5 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer" onClick={() => requestSort('type')}>
                  <div className="flex items-center">
                    Type
                    {getSortIcon('type')}
                  </div>
                </th>
                <th scope="col" className="px-6 py-5 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer" onClick={() => requestSort('status')}>
                  <div className="flex items-center">
                    Status
                    {getSortIcon('status')}
                  </div>
                </th>
                <th scope="col" className="px-6 py-5 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {currentAgents.length > 0 ? (
                currentAgents.map((agent, index) => (
                  <tr key={agent.id} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{agent.id}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{agent.name}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-500">{agent.mobile}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-500">{agent.type}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${agent.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                        }`}>
                        {agent.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex items-center space-x-3">
                        <button
                          onClick={() => handleEdit(agent.id)}
                          className="text-indigo-600 hover:text-indigo-900 cursor-pointer"
                        >
                          <Edit size={18} />
                        </button>
                        <button
                          onClick={() => handleDelete(agent.id)}
                          className="text-red-600 hover:text-red-900 cursor-pointer"
                        >
                          <Trash2 size={18} />
                        </button>
                        <button
                          onClick={() => handleStatusChange(agent.id)}
                          className={`${agent.status === 'Active' ? 'text-red-600 hover:text-red-900 cursor-pointer' : 'text-green-600 hover:text-green-900 cursor-pointer'
                            }`}
                        >
                          {agent.status === 'Active' ? <ShieldAlert size={18} /> : <ShieldCheck size={18} />}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="px-6 py-4 whitespace-nowrap text-center text-sm font-medium text-gray-500">
                    No agents found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination controls */}
        <div className="px-6 py-4 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between">
          <div className="flex items-center space-x-2 mb-4 sm:mb-0">
            <span className="text-sm text-gray-700">Rows per page:</span>
            <select
              value={rowsPerPage}
              onChange={(e) => {
                setRowsPerPage(Number(e.target.value));
                setCurrentPage(1);
              }}
              className="border border-gray-300  px-3 py-1 text-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 bg-white cursor-pointer"
            >
              <option value={5}>5</option>
              <option value={10}>10</option>
              <option value={20}>20</option>
              <option value={50}>50</option>
            </select>
            <span className="text-sm text-gray-700">
              {indexOfFirstAgent + 1}-{Math.min(indexOfLastAgent, filteredAgents.length)} of {filteredAgents.length}
            </span>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setCurrentPage(1)}
              disabled={currentPage === 1}
              className={`p-2 rounded-full ${currentPage === 1
                ? 'text-gray-400 cursor-not-allowed'
                : 'text-gray-700 hover:bg-gray-100 cursor-pointer'
                }`}
            >
              <ChevronLeft size={16} />
            </button>
            <button
              onClick={() => setCurrentPage(currentPage - 1)}
              disabled={currentPage === 1}
              className={`p-2 rounded-full ${currentPage === 1
                ? 'text-gray-400 cursor-not-allowed'
                : 'text-gray-700 hover:bg-gray-100 cursor-pointer'
                }`}
            >
              <ChevronLeft size={16} />
            </button>

            <div className="flex items-center space-x-1">
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                let pageToShow;
                if (totalPages <= 5) {
                  pageToShow = i + 1;
                } else if (currentPage <= 3) {
                  pageToShow = i + 1;
                } else if (currentPage >= totalPages - 2) {
                  pageToShow = totalPages - 4 + i;
                } else {
                  pageToShow = currentPage - 2 + i;
                }

                return (
                  <button
                    key={pageToShow}
                    onClick={() => setCurrentPage(pageToShow)}
                    className={`px-3 py-1 rounded-full ${currentPage === pageToShow
                      ? 'bg-blue-500 text-white'
                      : 'text-gray-700 hover:bg-gray-100 cursor-pointer'
                      }`}
                  >
                    {pageToShow}
                  </button>
                );
              })}
            </div>

            <button
              onClick={() => setCurrentPage(currentPage + 1)}
              disabled={currentPage === totalPages || totalPages === 0}
              className={`p-2 rounded-full ${currentPage === totalPages || totalPages === 0
                ? 'text-gray-400 cursor-not-allowed'
                : 'text-gray-700 hover:bg-gray-100 cursor-pointer'
                }`}
            >
              <ChevronRight size={16} />
            </button>
            <button
              onClick={() => setCurrentPage(totalPages)}
              disabled={currentPage === totalPages || totalPages === 0}
              className={`p-2 rounded-full ${currentPage === totalPages || totalPages === 0
                ? 'text-gray-400 cursor-not-allowed'
                : 'text-gray-700 hover:bg-gray-100 cursor-pointer'
                }`}
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>
      <EditAgentModal
        isOpen={editModalOpen}
        onClose={() => setEditModalOpen(false)}
        agent={selectedAgent}
        onSave={handleSaveEdit}
      />

      <DeleteModal
        isOpen={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        agentId={selectedAgent?.id}
        agentName={selectedAgent?.name}
        onConfirm={confirmDelete}
      />

      <StatusModal
        isOpen={statusModalOpen}
        onClose={() => setStatusModalOpen(false)}
        agent={selectedAgent}
        onConfirm={confirmStatusChange}
      />
    </div>
  );
};

export default AgentList;