// import { useEffect, useState, } from "react";

// import { useParams, } from "react-router-dom";

// import socket from "../socket";
// import Navbar from "../components/Navbar";
// import TeamRoomHero from "../components/team/TeamRoomHero";
// import TeamMembersCard from "../components/team/TeamMembersCard";
// import TeamChatSection from "../components/team/TeamChatSection";

// function TeamRoomPage() {

// 	const { id } = useParams();
// 	const [team, setTeam] = useState(null);
// 	const [messages, setMessages] = useState([]);
// 	const [loading, setLoading] = useState(true);

// 	// =========================
// 	// Fetch Workspace
// 	// =========================

// 	useEffect(() => {
// 		const fetchWorkspace =
// 			async () => {
// 				try {
// 					const token =
// 						localStorage.getItem(
// 							"token"
// 						);

// 					// =========================
// 					// Fetch Team
// 					// =========================

// 					const teamResponse =
// 						await fetch(
// 							`http://localhost:5000/api/team/${id}`,
// 							{
// 								headers: {
// 									Authorization:
// 										`Bearer ${token}`,
// 								},
// 							}
// 						);

// 					const teamData = await teamResponse.json();

// 					setTeam(
// 						teamData.team
// 					);

// 					// =========================
// 					// Fetch Messages
// 					// =========================

// 					const messageResponse =
// 						await fetch(
// 							`http://localhost:5000/api/team-message/${id}`,
// 							{
// 								headers: {
// 									Authorization:
// 										`Bearer ${token}`,
// 								},
// 							}
// 						);

// 					const messageData =
// 						await messageResponse.json();

// 					const currentUser =
// 						JSON.parse(
// 							localStorage.getItem(
// 								"user"
// 							)
// 						);

// 					const formattedMessages =
// 						messageData.messages.map(
// 							(message) => ({

// 								id:
// 									message._id,

// 								sender:
// 									message.sender?.fullName,

// 								text:
// 									message.text,

// 								time:
// 									new Date(
// 										message.createdAt
// 									).toLocaleTimeString(
// 										[],
// 										{
// 											hour: "2-digit",
// 											minute: "2-digit",
// 										}
// 									),

// 								isMine:
// 									message.sender?._id ===
// 									currentUser?.id,

// 							})
// 						);

// 					setMessages(
// 						formattedMessages
// 					);

// 				} catch (error) {

// 					console.log(error);

// 				} finally {

// 					setLoading(false);

// 				}

// 			};

// 		fetchWorkspace();

// 	}, [id]);

// 	// =========================
// 	// Socket Join Room
// 	// =========================

// 	useEffect(() => {

// 		socket.emit(
// 			"join-team",
// 			id
// 		);

// 		// =========================
// 		// Receive Message
// 		// =========================

// 		socket.on(
// 			"receive-message",
// 			(message) => {

// 				setMessages(
// 					(prev) => [
// 						...prev,
// 						message,
// 					]
// 				);

// 			}
// 		);

// 		return () => {

// 			socket.off(
// 				"receive-message"
// 			);

// 		};

// 	}, [id]);

// 	// =========================
// 	// Send Message
// 	// =========================

// 	const handleSendMessage =
// 		async (text) => {

// 			try {

// 				const token =
// 					localStorage.getItem(
// 						"token"
// 					);

// 				// =========================
// 				// Save DB
// 				// =========================

// 				const response =
// 					await fetch(
// 						`http://localhost:5000/api/team-message/${id}`,
// 						{
// 							method: "POST",

// 							headers: {

// 								"Content-Type":
// 									"application/json",

// 								Authorization:
// 									`Bearer ${token}`,
// 							},

// 							body: JSON.stringify({
// 								text,
// 							}),

// 						}
// 					);

// 				const data =
// 					await response.json();

// 				const currentUser =
// 					JSON.parse(
// 						localStorage.getItem(
// 							"user"
// 						)
// 					);

// 				const newMessage = {

// 					id:
// 						data.message._id,

// 					sender:
// 						currentUser.fullName,

// 					text:
// 						data.message.text,

// 					time:
// 						new Date(
// 							data.message.createdAt
// 						).toLocaleTimeString(
// 							[],
// 							{
// 								hour: "2-digit",
// 								minute: "2-digit",
// 							}
// 						),

// 					isMine:
// 						true,

// 				};

// 				// =========================
// 				// Emit Socket
// 				// =========================

// 				socket.emit(
// 					"send-message",
// 					{

// 						...newMessage,

// 						teamId:
// 							id,

// 					}
// 				);

// 			} catch (error) {

// 				console.log(error);

// 			}

// 		};

// 	// =========================
// 	// Loading
// 	// =========================

// 	if (loading) {

// 		return (

// 			<div className="min-h-screen bg-slate-50">

// 				<Navbar />

// 				<div className="max-w-7xl mx-auto px-6 py-20 text-center">

// 					<div className="w-16 h-16 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin mx-auto mb-5"></div>

// 					<h2 className="text-2xl font-bold text-slate-800">

// 						Memuat Team...

// 					</h2>

// 					<p className="text-slate-500 mt-2">

// 						Sedang mengambil data workspace team

// 					</p>

// 				</div>

// 			</div>

// 		);

// 	}

// 	// =========================
// 	// Not Found
// 	// =========================

// 	if (!team) {

// 		return (

// 			<div className="min-h-screen bg-slate-50">

// 				<Navbar />

// 				<div className="max-w-4xl mx-auto px-6 py-20 text-center">

// 					<h2 className="text-3xl font-bold text-slate-800">

// 						Team Tidak Ditemukan

// 					</h2>

// 					<p className="text-slate-500 mt-3">

// 						Team yang kamu cari mungkin sudah dihapus atau tidak tersedia.

// 					</p>

// 				</div>

// 			</div>

// 		);

// 	}

// 	return (

// 		<div className="min-h-screen bg-slate-50">

// 			{/* Navbar */}

// 			<Navbar />

// 			{/* Hero */}

// 			<TeamRoomHero
// 				team={team}
// 			/>

// 			{/* Main Layout */}

// 			<div className="max-w-7xl mx-auto px-6 py-8 grid grid-cols-1 xl:grid-cols-3 gap-6">

// 				{/* Left Sidebar */}

// 				<div className="space-y-6">

// 					<TeamMembersCard
// 						team={team}
// 					/>

// 				</div>

// 				{/* Chat Area */}

// 				<div className="xl:col-span-2">

// 					<TeamChatSection
// 						messages={messages}
// 						onSendMessage={handleSendMessage}
// 					/>

// 				</div>

// 			</div>

// 		</div>

// 	);

// }

// export default TeamRoomPage;