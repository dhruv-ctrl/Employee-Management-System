
const employees = [
    {
      "id": 1,
      "firstname": "John",
      "email": "employee1@example.com",
      "password": "123",
      "taskCounts": {
        "active": 3,
        "new": 2,
        "completed": 1,
        "failed": 1,
        "total": 4
      },
      "tasks": [
        {
          "active": true,
          "new": true,
          "completed": false,
          "failed": false,
          "task_title": "Complete project proposal",
          "task_description": "Draft and submit the quarterly project proposal document",
          "task_date": "2023-11-15",
          "category": "Documentation"
        },
        {
          "active": false,
          "new": false,
          "completed": true,
          "failed": false,
          "task_title": "Client meeting",
          "task_description": "Attend weekly sync with ABC Corp client",
          "task_date": "2023-11-10",
          "category": "Meeting"
        },
        {
          "active": true,
          "new": false,
          "completed": false,
          "failed": true,
          "task_title": "Bug fixes",
          "task_description": "Resolve critical bugs in authentication module",
          "task_date": "2023-11-12",
          "category": "Development"
        },
        {
          "active": true,
          "new": true,
          "completed": false,
          "failed": false,
          "task_title": "Team training",
          "task_description": "Conduct React.js workshop for junior developers",
          "task_date": "2023-11-20",
          "category": "Training"
        }
      ]
    },
    {
      "id": 2,
      "firstname": "Sarah",
      "email": "employee2@example.com",
      "password": "123",
      "taskCounts": {
        "active": 2,
        "new": 1,
        "completed": 1,
        "failed": 0,
        "total": 3
      },
      "tasks": [
        {
          "active": true,
          "new": false,
          "completed": false,
          "failed": false,
          "task_title": "Database optimization",
          "task_description": "Optimize SQL queries for reporting module",
          "task_date": "2023-11-14",
          "category": "Database"
        },
        {
          "active": false,
          "new": false,
          "completed": true,
          "failed": false,
          "task_title": "Monthly report",
          "task_description": "Prepare and submit department monthly report",
          "task_date": "2023-11-05",
          "category": "Reporting"
        },
        {
          "active": true,
          "new": true,
          "completed": false,
          "failed": false,
          "task_title": "Server maintenance",
          "task_description": "Perform routine maintenance on production servers",
          "task_date": "2023-11-18",
          "category": "DevOps"
        }
      ]
    },
    {
      "id": 3,
      "firstname": "Michael",
      "email": "employee3@example.com",
      "password": "123",
      "taskCounts": {
        "active": 3,
        "new": 1,
        "completed": 1,
        "failed": 1,
        "total": 5
      },
      "tasks": [
        {
          "active": true,
          "new": true,
          "completed": false,
          "failed": false,
          "task_title": "UI redesign",
          "task_description": "Create mockups for dashboard redesign",
          "task_date": "2023-11-16",
          "category": "Design"
        },
        {
          "active": true,
          "new": false,
          "completed": false,
          "failed": false,
          "task_title": "User testing",
          "task_description": "Conduct usability tests with 5 participants",
          "task_date": "2023-11-11",
          "category": "Testing"
        },
        {
          "active": false,
          "new": false,
          "completed": true,
          "failed": false,
          "task_title": "Content update",
          "task_description": "Update help center documentation",
          "task_date": "2023-11-08",
          "category": "Documentation"
        },
        {
          "active": false,
          "new": false,
          "completed": false,
          "failed": true,
          "task_title": "Feature implementation",
          "task_description": "Implement export to PDF functionality",
          "task_date": "2023-11-09",
          "category": "Development"
        },
        {
          "active": true,
          "new": false,
          "completed": false,
          "failed": false,
          "task_title": "Performance review",
          "task_description": "Complete self-evaluation for Q3 performance review",
          "task_date": "2023-11-22",
          "category": "HR"
        }
      ]
    },
    {
      "id": 4,
      "firstname": "Emily",
      "email": "employee4@example.com",
      "password": "123",
      "taskCounts": {
        "active": 4,
        "new": 2,
        "completed": 2,
        "failed": 1,
        "total": 6
      },
      "tasks": [
        {
          "active": true,
          "new": false,
          "completed": false,
          "failed": false,
          "task_title": "Marketing campaign",
          "task_description": "Launch new social media campaign",
          "task_date": "2023-11-17",
          "category": "Marketing"
        },
        {
          "active": true,
          "new": true,
          "completed": false,
          "failed": false,
          "task_title": "Competitor analysis",
          "task_description": "Research and document competitor features",
          "task_date": "2023-11-19",
          "category": "Research"
        },
        {
          "active": false,
          "new": false,
          "completed": true,
          "failed": false,
          "task_title": "Budget approval",
          "task_description": "Get approval for Q4 marketing budget",
          "task_date": "2023-11-07",
          "category": "Finance"
        },
        {
          "active": true,
          "new": false,
          "completed": false,
          "failed": true,
          "task_title": "Webinar preparation",
          "task_description": "Prepare materials for product webinar",
          "task_date": "2023-11-13",
          "category": "Event"
        },
        {
          "active": true,
          "new": true,
          "completed": false,
          "failed": false,
          "task_title": "Customer interviews",
          "task_description": "Conduct 5 customer satisfaction interviews",
          "task_date": "2023-11-21",
          "category": "Research"
        },
        {
          "active": false,
          "new": false,
          "completed": true,
          "failed": false,
          "task_title": "Press release",
          "task_description": "Draft and distribute press release",
          "task_date": "2023-11-06",
          "category": "PR"
        }
      ]
    },
    {
      "id": 5,
      "firstname": "David",
      "email": "employee5@example.com",
      "password": "123",
      "taskCounts": {
        "active": 6,
        "new": 2,
        "completed": 3,
        "failed": 1,
        "total": 10
      },
      "tasks": [
        {
          "active": true,
          "new": true,
          "completed": false,
          "failed": false,
          "task_title": "Inventory check",
          "task_description": "Perform quarterly inventory audit",
          "task_date": "2023-11-23",
          "category": "Operations"
        },
        {
          "active": true,
          "new": false,
          "completed": false,
          "failed": false,
          "task_title": "Vendor meeting",
          "task_description": "Negotiate contract with new supplier",
          "task_date": "2023-11-16",
          "category": "Procurement"
        },
        {
          "active": false,
          "new": false,
          "completed": true,
          "failed": false,
          "task_title": "Safety inspection",
          "task_description": "Complete monthly workplace safety inspection",
          "task_date": "2023-11-03",
          "category": "Compliance"
        },
        {
          "active": true,
          "new": false,
          "completed": false,
          "failed": true,
          "task_title": "Equipment upgrade",
          "task_description": "Install new production line equipment",
          "task_date": "2023-11-14",
          "category": "Operations"
        },
        {
          "active": true,
          "new": true,
          "completed": false,
          "failed": false,
          "task_title": "Team building",
          "task_description": "Organize quarterly team building activity",
          "task_date": "2023-11-24",
          "category": "HR"
        },
        {
          "active": false,
          "new": false,
          "completed": true,
          "failed": false,
          "task_title": "Process documentation",
          "task_description": "Document new quality control procedures",
          "task_date": "2023-11-04",
          "category": "Documentation"
        },
        {
          "active": true,
          "new": false,
          "completed": false,
          "failed": false,
          "task_title": "Budget review",
          "task_description": "Review department spending against budget",
          "task_date": "2023-11-17",
          "category": "Finance"
        },
        {
          "active": true,
          "new": true,
          "completed": false,
          "failed": false,
          "task_title": "New hire onboarding",
          "task_description": "Onboard 2 new team members",
          "task_date": "2023-11-25",
          "category": "HR"
        },
        {
          "active": false,
          "new": false,
          "completed": true,
          "failed": false,
          "task_title": "Software update",
          "task_description": "Update all workstations to latest OS version",
          "task_date": "2023-11-02",
          "category": "IT"
        },
        {
          "active": true,
          "new": false,
          "completed": false,
          "failed": false,
          "task_title": "Customer complaint resolution",
          "task_description": "Resolve priority customer complaint #4572",
          "task_date": "2023-11-15",
          "category": "Customer Service"
        }
      ]
    }
  ];

    
        const admin= [{
          "id": 100,
          "email": "admin@example.com",
          "password": "123"
        }]
      
  export const setLocalStorage=()=>{

    localStorage.setItem("employees",JSON.stringify(employees));
    localStorage.setItem("admin",JSON.stringify(admin));

  }


  export const getLocalStorage=()=>{
    const employees = JSON.parse(localStorage.getItem("employees"));

    const admin = JSON.parse(localStorage.getItem("admin"));
    return {employees, admin};
    
  }