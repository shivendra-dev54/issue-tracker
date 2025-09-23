import { useEffect, useState, useCallback } from "react";
import { useAuthStore } from "../lib/AuthStore";
import { request } from "../utils/requestHandler";
import { useNavigate } from "react-router";

const STATUS_OPTIONS = ["open", "in-progress", "closed"];
const PRIORITY_OPTIONS = ["low", "medium", "high"];

export default function IssuesPage() {
	const { user, logout } = useAuthStore();
	const [issues, setIssues] = useState<any[]>([]);
	const [users, setUsers] = useState<any[]>([]); // for dropdown
	const navigate = useNavigate();

	// new issue state
	const [newIssue, setNewIssue] = useState({
		title: "",
		description: "",
		status: STATUS_OPTIONS[0],
		priority: PRIORITY_OPTIONS[1],
		assignee: "",
	});
	const [showDetails, setShowDetails] = useState(false);

	const fetchIssues = async () => {
		const res = await request("/issues", {}, "GET");
		const data = await res.json();
		if (data?.success) setIssues(data.data);
	};

	const fetchUsers = async () => {
		const res = await request("/user/all", {}, "GET");
		const data = await res.json();
		if (data?.success) setUsers(data.data);
	};

	const addIssue = async () => {
		if (!newIssue.title.trim()) return;

		const res = await request("/issues/", newIssue, "POST");
		const data = await res.json();

		if (data.success) {
			setNewIssue({
				title: "",
				description: "",
				status: STATUS_OPTIONS[0],
				priority: PRIORITY_OPTIONS[1],
				assignee: "",
			});
			setShowDetails(false);
			fetchIssues();
		}
	};

	const logout_handler = async () => {
		await request("/user/logout", {}, "POST");
		logout();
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
		fetchIssues();
		fetchUsers();
	}, [check_user_status]);

	return (
		<div className="min-h-content bg-black text-white p-6">
			<div className="max-w-3xl mx-auto">
				<h1 className="text-3xl font-bold mb-6">All Issues</h1>

				{/* Create New Issue */}
				<div className="flex flex-col gap-3 mb-6 bg-gray-900 p-4 rounded border border-gray-800">
					<input
						type="text"
						placeholder="Issue Title..."
						value={newIssue.title}
						onChange={(e) => {
							setNewIssue({ ...newIssue, title: e.target.value });
							if (!showDetails && e.target.value.trim()) {
								setShowDetails(true);
							}
							if (showDetails && !e.target.value.trim()) {
								setShowDetails(false);
							}
						}}
						className="p-3 bg-black border border-gray-700 rounded text-white"
					/>

					{showDetails && (
						<>
							<textarea
								placeholder="Description..."
								value={newIssue.description}
								onChange={(e) =>
									setNewIssue({ ...newIssue, description: e.target.value })
								}
								className="p-3 bg-black border border-gray-700 rounded text-white resize-none"
							/>

							<select
								value={newIssue.status}
								onChange={(e) =>
									setNewIssue({ ...newIssue, status: e.target.value })
								}
								className="p-3 bg-black border border-gray-700 rounded text-white"
							>
								{STATUS_OPTIONS.map((s) => (
									<option key={s} value={s}>
										{s}
									</option>
								))}
							</select>

							<select
								value={newIssue.priority}
								onChange={(e) =>
									setNewIssue({ ...newIssue, priority: e.target.value })
								}
								className="p-3 bg-black border border-gray-700 rounded text-white"
							>
								{PRIORITY_OPTIONS.map((p) => (
									<option key={p} value={p}>
										{p}
									</option>
								))}
							</select>

							<select
								value={newIssue.assignee}
								onChange={(e) =>
									setNewIssue({ ...newIssue, assignee: e.target.value })
								}
								className="p-3 bg-black border border-gray-700 rounded text-white"
							>
								<option value="">Select Assignee</option>
								{users.map((u) => (
									<option key={u.id} value={u.id}>
										{u.id}: {u.username}
									</option>
								))}
							</select>

							<button
								onClick={addIssue}
								className="px-4 py-2 bg-green-700 hover:bg-green-600 rounded"
							>
								Create Issue
							</button>
						</>
					)}
				</div>

				{/* Issues List */}
				<ul className="space-y-3">
					{issues.map((issue) => (
						<li
							key={issue.id}
							onClick={() => navigate(`/issues/${issue.id}`)}
							className="cursor-pointer flex flex-col bg-gray-900 p-3 rounded border border-gray-800 hover:bg-gray-800"
						>
							<h2 className="font-bold text-lg">{issue.title}</h2>
							<p className="truncate text-slate-500">status: {issue.status}</p>
						</li>
					))}
				</ul>

				{/* Logout */}
				<button
					onClick={logout_handler}
					className="mt-10 w-full p-3 bg-gray-800 hover:bg-gray-700 rounded"
				>
					Logout
				</button>
			</div>
		</div>
	);
}
