/* All organizations, messages, accounts, addresses and events are fictional. */
const MISSIONS = [
 {id:"PH-01",title:"The midnight invoice",category:"Email security",severity:"HIGH",asset:"MAIL",brief:"Finance received an unexpected invoice demanding immediate payment. Inspect the message and decide how to contain the risk.",evidence:[
 ["Email header","From: billing@northbridge-payments.example\nTo: finance@aegis.example\nReply-To: urgent@external-mail.example","The reply address does not match the expected vendor.",true],
 ["Message body","Payment overdue. Open the attachment today or your account will be suspended.","Urgency and threats are common social engineering tactics.",true],
 ["Attachment","Invoice_2026.html • unexpected HTML document","An unexpected active-content attachment warrants caution.",true],
 ["Directory","Finance department: 12 active employees","Routine directory information.",false]
 ],actions:[["Quarantine email and verify vendor independently",true],["Reply to the sender with payment information",false],["Forward the attachment to all staff",false]],explain:"Quarantine the message, report it to security, and verify payment requests using a known contact."},
 {id:"ID-02",title:"Identity under pressure",category:"Identity security",severity:"HIGH",asset:"IDENTITY",brief:"An account has triggered an authentication alert. Find the signs of possible compromise.",evidence:[
 ["Authentication log","09:10 • 28 failed attempts\n09:11 • successful sign-in from unfamiliar location","A burst of failures followed by a new sign-in is suspicious.",true],
 ["MFA log","09:11 • 9 push requests; final request approved","Repeated unexpected prompts may indicate MFA fatigue.",true],
 ["User report","Employee denies initiating any login this morning.","The account owner did not authorize the activity.",true],
 ["Maintenance","Weekly documentation update completed.","Unrelated routine maintenance.",false]
 ],actions:[["Revoke suspicious sessions, restrict account and verify owner",true],["Disable MFA for the account",false],["Ignore the successful sign-in",false]],explain:"Contain the suspected account compromise, investigate sessions, reset credentials where appropriate and restore secure access."},
 {id:"NET-03",title:"Signal in the noise",category:"Network defence",severity:"MEDIUM",asset:"GATEWAY",brief:"The network monitor reports unusual outbound connections. Identify the relevant indicators.",evidence:[
 ["Traffic log","WS-07 → 192.0.2.45 • repeated unusual outbound connections","Unexpected repeated traffic to a previously unseen destination.",true],
 ["DNS log","WS-07 • repeated requests to unknown-sync.example","Unusual domain activity should be investigated.",true],
 ["Asset baseline","WS-07 normally communicates with internal services only.","The observed traffic differs from the baseline.",true],
 ["Backup log","Approved backup job completed normally.","Expected activity is not an indicator by itself.",false]
 ],actions:[["Contain WS-07, preserve logs and investigate traffic",true],["Turn off network monitoring",false],["Block all internal business traffic indefinitely",false]],explain:"Contain the affected host proportionately and preserve evidence; use validated indicators and normal traffic baselines."},
 {id:"END-04",title:"Files in lockdown",category:"Endpoint response",severity:"CRITICAL",asset:"WORKSTATION",brief:"A workstation reports widespread unexpected file modifications. Prevent further spread.",evidence:[
 ["Endpoint alert","WS-03 • hundreds of rapid file renames","Rapid unexpected mass changes may indicate ransomware.",true],
 ["User report","Files cannot be opened; unfamiliar ransom message displayed.","A ransom notice is a strong indicator of compromise.",true],
 ["Process monitor","Unrecognized process writing to shared folders","Unexpected access to shared data raises the risk of spread.",true],
 ["Inventory","WS-03 screen resolution: 1920×1080","Unrelated hardware setting.",false]
 ],actions:[["Isolate workstation and notify incident response",true],["Delete all backups immediately",false],["Continue using the affected machine",false]],explain:"Isolate the affected endpoint, preserve evidence, involve incident responders and verify clean backups before recovery."},
 {id:"DATA-05",title:"The public archive",category:"Data protection",severity:"HIGH",asset:"STORAGE",brief:"A storage audit identifies a possible exposure of sensitive files. Investigate the access configuration.",evidence:[
 ["Policy audit","Customer archive • anonymous read access enabled","Anonymous access conflicts with the private data policy.",true],
 ["Access review","Recent unknown downloads from the archive","Unexpected downloads may indicate exposure.",true],
 ["Classification","Archive contains simulated confidential customer records","The sensitivity increases potential impact.",true],
 ["Disk capacity","Storage utilization: 42%","Routine capacity information.",false]
 ],actions:[["Remove public access, preserve audit logs and escalate",true],["Publish the archive link publicly",false],["Erase the access logs",false]],explain:"Restrict access quickly, preserve audit records and escalate for an appropriate exposure assessment."},
 {id:"SOC-06",title:"Operation Blackout",category:"Crisis response",severity:"CRITICAL",asset:"GATEWAY",brief:"Several alerts arrive together. Identify linked indicators and prioritize containment without disrupting the whole organization.",evidence:[
 ["Identity alert","Privileged account signed in from an unfamiliar location","Potential misuse of a high-privilege account.",true],
 ["Endpoint alert","Admin workstation shows suspicious file changes","The workstation may be compromised.",true],
 ["Network alert","Admin workstation sends unusual traffic to an unknown endpoint","Correlated network activity increases suspicion.",true],
 ["Facility report","Scheduled elevator maintenance completed","No apparent connection to the cyber incident.",false],
 ["Service monitor","Public website is responding normally","Normal service status does not itself indicate compromise.",false]
 ],actions:[["Isolate affected host, revoke suspicious access and coordinate response",true],["Ignore all alerts until tomorrow",false],["Destroy all systems and records",false]],explain:"Correlate alerts, prioritize targeted containment, preserve evidence and coordinate recovery with incident response."}
];
// Vary option order without randomizing during a mission.
MISSIONS.forEach((mission,index)=>{
 const shift=(index+1)%mission.actions.length;
 mission.actions=mission.actions.slice(shift).concat(mission.actions.slice(0,shift));
 const evidenceShift=(index+2)%mission.evidence.length;
 mission.evidence=mission.evidence.slice(evidenceShift).concat(mission.evidence.slice(0,evidenceShift));
});
if(typeof module !== "undefined") module.exports = MISSIONS;
