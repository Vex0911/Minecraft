
"use strict";
(function(){
	window.eaglercraftXOpts.assetsURI = "assets/client-assets.epw";

	var launchInterval = -1;
	var launchCounter = 1;
	var launchCountdownNumberElement = null;
	var launchCountdownProgressElement = null;
	var launchSkipCountdown = false;

	/*
	 * Lightweight browser/network diagnostics.
	 * This checks browser WebRTC capability and launcher relay configuration;
	 * it does not attempt to connect to a relay or modify game networking.
	 */
	function addNetworkDiagnostics() {
		if(document.getElementById("eagler-network-diagnostics")) return;

		var root = document.createElement("div");
		root.id = "eagler-network-diagnostics";
		root.style.cssText = "position:fixed;right:10px;bottom:10px;z-index:2147483647;font:13px Arial,sans-serif;color:#f4f4f4;";
		
		var toggle = document.createElement("button");
		toggle.type = "button";
		toggle.textContent = "Network check";
		toggle.style.cssText = "padding:8px 11px;border:1px solid #777;border-radius:6px;background:#222;color:#fff;font-weight:bold;cursor:pointer;";
		
		var panel = document.createElement("div");
		panel.style.cssText = "display:none;width:min(310px,calc(100vw - 40px));max-height:60vh;overflow:auto;margin-top:7px;padding:12px;border:1px solid #777;border-radius:7px;background:rgba(20,20,20,.97);box-shadow:0 2px 12px #0009;";
		
		var heading = document.createElement("div");
		heading.textContent = "Multiplayer diagnostics";
		heading.style.cssText = "font-weight:bold;font-size:14px;margin-bottom:9px;";
		panel.appendChild(heading);

		var results = document.createElement("div");
		results.style.cssText = "line-height:1.55;white-space:pre-wrap;overflow-wrap:anywhere;";
		panel.appendChild(results);

		var refresh = document.createElement("button");
		refresh.type = "button";
		refresh.textContent = "Run checks again";
		refresh.style.cssText = "margin-top:10px;padding:6px 9px;border:1px solid #888;border-radius:4px;background:#333;color:#fff;cursor:pointer;";
		panel.appendChild(refresh);

		toggle.addEventListener("click", function() {
			panel.style.display = panel.style.display === "none" ? "block" : "none";
			if(panel.style.display === "block") runChecks();
		});
		refresh.addEventListener("click", runChecks);
		root.appendChild(toggle);
		root.appendChild(panel);
		document.body.appendChild(root);

		function row(label, value, good) {
			return label + ": " + value + (good === null ? "" : (good ? " [OK]" : " [CHECK]"));
		}

		function runChecks() {
			var lines = [];
			var rtcAvailable = typeof window.RTCPeerConnection === "function";
			lines.push(row("WebRTC API", rtcAvailable ? "available" : "not available", rtcAvailable));

			var peerTest = "not tested";
			if(rtcAvailable) {
				var peer = null;
				try {
					peer = new window.RTCPeerConnection({iceServers: []});
					var channel = peer.createDataChannel("eagler-diagnostic");
					peerTest = channel ? "peer + data channel created" : "data channel unavailable";
					if(channel) channel.close();
				} catch(error) {
					peerTest = "failed: " + (error && error.message ? error.message : String(error));
				} finally {
					if(peer) {
						try { peer.close(); } catch(ignore) {}
					}
				}
			}
			lines.push(row("WebRTC creation", peerTest, rtcAvailable ? peerTest.indexOf("created") === 0 : false));
			lines.push(row("Secure context", window.isSecureContext ? "yes" : "no", !!window.isSecureContext));
			lines.push(row("WebSocket API", typeof window.WebSocket === "function" ? "available" : "not available", typeof window.WebSocket === "function"));

			var relays = window.eaglercraftXOpts && Array.isArray(window.eaglercraftXOpts.relays) ? window.eaglercraftXOpts.relays : [];
			lines.push(row("Configured relays", String(relays.length), relays.length > 0));
			if(relays.length) {
				relays.forEach(function(relay, index) {
					lines.push("  " + (index + 1) + ". " + (relay && relay.addr ? relay.addr : "missing address") + (relay && relay.primary ? " (primary)" : ""));
				});
			}

			lines.push("");
			lines.push("Note: these checks do not test whether a relay is online or whether the game enables LAN hosting.");
			results.textContent = lines.join("\n");
		}
	}

	var launchTick = function() {
		launchCountdownNumberElement.innerText = "" + Math.floor(6.0 - launchCounter * 0.06);
		launchCountdownProgressElement.style.width = "" + launchCounter + "%";
		if(++launchCounter > 100 || launchSkipCountdown) {
			clearInterval(launchInterval);
			setTimeout(function() { document.body.removeChild(document.getElementById("launch_countdown_screen")); document.body.style.backgroundColor = "black"; main(); }, 50);
		}
	};

	window.addEventListener("load", function() {
		launchCountdownNumberElement = document.getElementById("launchCountdownNumber");
		launchCountdownProgressElement = document.getElementById("launchCountdownProgress");
		launchInterval = setInterval(launchTick, 50);
		document.getElementById("skipCountdown").addEventListener("click", function() {
			launchSkipCountdown = true;
		});
		addNetworkDiagnostics();
	});
})();
