import { DataGrid } from "@mui/x-data-grid";
import type { GridColDef } from "@mui/x-data-grid";
import type { TeamMember, Task } from "../types";

import { getWorkload, getCompletionPercentage } from "../utils/teamHelpers"; 

interface TeamTableProps {
  members: TeamMember[];
  tasks: Task[];
  onSelectMember: (id: number) => void;
}

function TeamTable({
  members,
  tasks,
  onSelectMember
}: TeamTableProps) {

  const rows = members.map((member) => {
    const memberTasks = tasks.filter(
      (task) => task.userId === member.id
    );

    const openTasks = memberTasks.filter(
      (task) => !task.completed
    ).length;

    const doneTasks = memberTasks.filter(
      (task) => task.completed
    ).length;

    const percentage = getCompletionPercentage(
      memberTasks.length,
      doneTasks
    );

    const workload = getWorkload(openTasks);

    return {
      id: member.id,
      name: member.name,
      company: member.company.name,
      openTasks,
      doneTasks,
      percentage: `${percentage}%`,
      workload
    };
  });

  const columns: GridColDef[] = [
    {
      field: "name",
      headerName: "Name",
      flex: 1,
      minWidth: 150
    },
    {
      field: "company",
      headerName: "Company",
      flex: 1,
      minWidth: 150
    },
    {
      field: "openTasks",
      headerName: "Open Tasks",
      width: 120
    },
    {
      field: "doneTasks",
      headerName: "Done Tasks",
      width: 120
    },
    {
      field: "percentage",
      headerName: "% Done",
      width: 100
    },
  {
  field: "workload",
  headerName: "Workload",
  flex: 1,
  renderCell: (params) => {
    const color =
      params.value === "Overloaded"
        ? "#e53935"
        : params.value === "Busy"
        ? "#edc02a"
        : "#2e7d32";

    return (
      <span
        style={{
          backgroundColor: color,
          color: "#ffffff",
          padding: "5px 12px",
          borderRadius: "20px",
          fontWeight: "bold"
        }}
      >
        {params.value}
      </span>
    );
  }
}
  ];

  return (
    <div style={{ width: "100%" }}>
      <DataGrid
        rows={rows}
        columns={columns}
        autoHeight
        pageSizeOptions={[5, 10]}
        initialState={{
          pagination: {
            paginationModel: {
              pageSize: 10,
              page: 0
            }
          }
        }}
        onRowClick={(params) => {
          onSelectMember(params.row.id);
        }}
        disableRowSelectionOnClick
      />
    </div>
  );
}

export default TeamTable;
