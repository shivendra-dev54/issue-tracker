import { useEffect, useState, useCallback } from "react";
import { useAuthStore } from "../lib/AuthStore";
import { request } from "../utils/requestHandler";
import { useNavigate } from "react-router";

export default function IssuesPage() {
	const { user, logout } = useAuthStore();
	const [issues, setIssues] = useState<any[]>([]);
	const navigate = useNavigate();

	const fetchIssues = async () => {
		const res = await request("/issues", {}, "GET");
		const data = await res.json();
		if (data?.success) setIssues(data.data); // fetch all issues
	};

	const logout_handler = async () => {
		await request("/user/logout", {}, "POST");
		logout();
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
	}, [check_user_status]);

	return (
		<div className="min-h-content bg-black text-white p-6">
			<div className="max-w-3xl mx-auto">
				<h1 className="text-3xl font-bold mb-6">All Issues</h1>

				<ul className="space-y-3">
					{issues.map((issue) => (
						<li
							key={issue.id}
							onClick={() => navigate(`/issues/${issue.id}`)}
							className="cursor-pointer flex flex-col bg-gray-900 p-3 rounded border border-gray-800 hover:bg-gray-800"
						>
							<h2 className="font-bold text-lg">{issue.title}</h2>
							<p>{issue.description}</p>
							<p className="text-sm text-gray-400">
								Status: {issue.status} | Priority: {issue.priority} | Assignee:{" "}
								{issue.assignee || "Unassigned"}
							</p>
						</li>
					))}
				</ul>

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
