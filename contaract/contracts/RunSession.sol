// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract RunSession {
    struct Session {
        uint256 nonce;
        address user;
        int256 startLatitude;
        int256 startLongitude;
        uint256 startTimestamp;
        uint256 endTimestamp;
        bool isActive;
    }

    mapping(address => Session[]) private userSessions;
    mapping(address => uint256) private activeSessionIndex;

    event SessionStarted(address indexed user, uint256 nonce, uint256 timestamp);
    event SessionEnded(address indexed user, uint256 nonce, uint256 timestamp);

    function startSession(int256 latitude, int256 longitude) external {
        require(userSessions[msg.sender][activeSessionIndex[msg.sender]].isActive == false, "Active session exists");
        
        uint256 nonce = uint256(keccak256(abi.encodePacked(
            block.timestamp,
            msg.sender,
            latitude,
            longitude
        )));

        Session memory newSession = Session({
            nonce: nonce,
            user: msg.sender,
            startLatitude: latitude,
            startLongitude: longitude,
            startTimestamp: block.timestamp,
            endTimestamp: 0,
            isActive: true
        });

        userSessions[msg.sender].push(newSession);
        activeSessionIndex[msg.sender] = userSessions[msg.sender].length - 1;

        emit SessionStarted(msg.sender, nonce, block.timestamp);
    }

    function endSession() external {
        uint256 currentIndex = activeSessionIndex[msg.sender];
        require(userSessions[msg.sender][currentIndex].isActive, "No active session");
        require(userSessions[msg.sender][currentIndex].user == msg.sender, "Not session owner");

        userSessions[msg.sender][currentIndex].endTimestamp = block.timestamp;
        userSessions[msg.sender][currentIndex].isActive = false;

        emit SessionEnded(
            msg.sender,
            userSessions[msg.sender][currentIndex].nonce,
            block.timestamp
        );
    }

    function getActiveSession() external view returns (
        uint256 nonce,
        int256 startLatitude,
        int256 startLongitude,
        uint256 startTimestamp,
        bool isActive
    ) {
        uint256 currentIndex = activeSessionIndex[msg.sender];
        Session memory session = userSessions[msg.sender][currentIndex];
        return (
            session.nonce,
            session.startLatitude,
            session.startLongitude,
            session.startTimestamp,
            session.isActive
        );
    }

    function getSessionHistory() external view returns (
        uint256[] memory nonces,
        int256[] memory startLatitudes,
        int256[] memory startLongitudes,
        uint256[] memory startTimestamps,
        uint256[] memory endTimestamps
    ) {
        Session[] memory sessions = userSessions[msg.sender];
        uint256 length = sessions.length;

        nonces = new uint256[](length);
        startLatitudes = new int256[](length);
        startLongitudes = new int256[](length);
        startTimestamps = new uint256[](length);
        endTimestamps = new uint256[](length);

        for (uint256 i = 0; i < length; i++) {
            nonces[i] = sessions[i].nonce;
            startLatitudes[i] = sessions[i].startLatitude;
            startLongitudes[i] = sessions[i].startLongitude;
            startTimestamps[i] = sessions[i].startTimestamp;
            endTimestamps[i] = sessions[i].endTimestamp;
        }

        return (nonces, startLatitudes, startLongitudes, startTimestamps, endTimestamps);
    }
} 