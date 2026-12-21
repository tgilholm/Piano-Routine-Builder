/**
 * Converts a time given into seconds into a presentable format
 * @param {number} seconds 
 * @returns time formatted as "00:00" (hh:mm)
 */
export function formatTime(seconds) {
    console.log(seconds);
    const m = Math.floor(seconds / 60); // convert to minutes, round down
    const s = seconds % 60; // remainder 

    // pad with '0's for empty leading minutes/seconds
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

/**
 * Gets the total time in seconds for a routine
 * @param {*} routine 
 * @returns {number} the total time in seconds
 */
export function getRoutineTotalTime(routine) {
    return routine.reduce((sum, item) => sum + item.seconds, 0);
}
