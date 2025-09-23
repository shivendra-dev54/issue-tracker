import { useEffect, useState, useCallback } from "react";
import { useAuthStore } from "../lib/AuthStore";
import { request } from "../utils/requestHandler";
import { useNavigate, useParams } from "react-router";

const STATUS_OPTIONS = ["open", "in-progress", "closed"];
const PRIORITY_OPTIONS = ["low", "medium", "high"];

export default function IssueDetailPage() {
	const { user, logout } = useAuthStore();
	const { issueId } = useParams<{ issueId: string }>();
	const [issue, setIssue] = useState<any>(null);
	const [editing, setEditing] = useState(false);

	const [editTitle, setEditTitle] = useState("");
	const [editDescription, setEditDescription] = useState("");
	const [editStatus, setEditStatus] = useState("");
	const [editPriority, setEditPriority] = useState("");
	const [editAssignee, setEditAssignee] = useState("");

	const navigate = useNavigate();

	const fetchIssue = async () => {
		const res = await request(`/issues/${issueId}`, {}, "GET");
		const data = await res.json();
		if (data?.success) {
			setIssue(data.data);
			setEditTitle(data.data.title);
			setEditDescription(data.data.description || "");
			setEditStatus(data.data.status);
			setEditPriority(data.data.priority);
			setEditAssignee(data.data.assignee || "");
		} else {
			navigate("/issues");
		}
	};

	const updateIssue = async () => {
		if (!editTitle.trim()) return;
		const payload: any = {
			title: editTitle,
			description: editDescription,
			status: editStatus,
			priority: editPriority,
			assignee: editAssignee
		};

		const res = await request(`/issues/${issueId}`, payload, "PUT");
		const data = await res.json();
		if (data.success) {
			setEditing(false);
			fetchIssue();
		}
	};

	const deleteIssue = async () => {
		if (!window.confirm("Are you sure you want to delete this issue?")) return;
		const res = await request(`/issues/${issueId}`, {}, "DELETE");
		const data = await res.json();
		if (data.success) {
			navigate("/issues");
		}
	};

	const go_back_handler = async () => {
		navigate("/");
	};

	const check_user_status = useCallback(async () => {
		if (!user) {
			logout();
			navigate("/");
		}
	}, [user, logout, navigate]);

	useEffect(() => {
		check_user_status();
		fetchIssue();
	}, [check_user_status]);

	if (!issue) return <div className="text-white p-6">Loading...</div>;

	const canEdit = issue.reporter_id === user!.id;

	return (
		<div className="min-h-content bg-black text-white p-6">
			<div className="max-w-2xl mx-auto">
				<h1 className="text-3xl font-bold mb-4">Issue Detail</h1>

				{editing ? (
					<div className="flex flex-col gap-3">
						<input
							type="text"
							value={editTitle}
							onChange={(e) => setEditTitle(e.target.value)}
							className="p-3 bg-black border border-gray-700 rounded text-white"
							placeholder="Title"
						/>
						<textarea
							value={editDescription}
							onChange={(e) => setEditDescription(e.target.value)}
							className="p-3 bg-black border border-gray-700 rounded text-white resize-none"
							placeholder="Description"
						/>
						<select
							value={editStatus}
							onChange={(e) => setEditStatus(e.target.value)}
							className="p-3 bg-black border border-gray-700 rounded text-white"
						>
							{STATUS_OPTIONS.map((s) => (
								<option key={s} value={s}>{s}</option>
							))}
						</select>
						<select
							value={editPriority}
							onChange={(e) => setEditPriority(e.target.value)}
							className="p-3 bg-black border border-gray-700 rounded text-white"
						>
							{PRIORITY_OPTIONS.map((p) => (
								<option key={p} value={p}>{p}</option>
							))}
						</select>
						<input
							type="text"
							value={editAssignee}
							onChange={(e) => setEditAssignee(e.target.value)}
							className="p-3 bg-black border border-gray-700 rounded text-white"
							placeholder="Assignee"
						/>
						<div className="flex gap-2">
							<button onClick={updateIssue} className="px-4 bg-green-700 hover:bg-green-600 rounded">
								Save
							</button>
							<button onClick={() => setEditing(false)} className="px-4 bg-gray-700 hover:bg-gray-600 rounded">
								Cancel
							</button>
						</div>
					</div>
				) : (
					<div>
						<h2 className="text-xl font-bold">{issue.title}</h2>
						<p className="my-2">{issue.description}</p>
						<p className="text-sm text-gray-400">
							Status: {issue.status} | Priority: {issue.priority} | Assignee: {issue.assignee || "Unassigned"}
						</p>
						{canEdit && (
							<div className="flex gap-2 mt-4">
								<button onClick={() => setEditing(true)} className="px-4 py-2 bg-blue-600 hover:bg-blue-500 rounded">
									Edit Issue
								</button>
								<button onClick={deleteIssue} className="px-4 py-2 bg-red-600 hover:bg-red-500 rounded">
									Delete Issue
								</button>
							</div>
						)}
					</div>
				)}

				<button onClick={go_back_handler} className="mt-10 w-full p-3 bg-gray-800 hover:bg-gray-700 rounded">
					Go Back
				</button>
			</div>
		</div>
	);
}
