export type Guest = string
export type GuestList = Guest[]
export type GuestPair = [Guest, Guest]
export type GuestPairList = GuestPair[]

export function canSeat(guests : GuestList, pairs : GuestPairList) : Boolean {
    var table1 = new Set<Guest>()
    var table2 = new Set<Guest>()

    // Need to sort alphabetically no matter the order so that we handle all of a certain guests conditions before any others
    pairs = [...pairs].sort((pair1, pair2) => {
        var pair1First = pair1[0].localeCompare(pair1[1]) < 0 ? pair1[0] : pair1[1]
        var pair2First = pair2[0].localeCompare(pair2[1]) < 0 ? pair2[0] : pair2[1]
        return pair1First.localeCompare(pair2First)
    });

    for(let idx in pairs) {
        var pair = pairs[idx]
        if (!pair) {
            continue
        }
        var [guestA, guestB] = pair;
        if (!guestA || !guestB) {
            continue;
        }
        if (table1.has(guestA)) {
            if (table1.has(guestB)) {
                return false;
            }
            table2.add(guestB);
        }
        else if (table2.has(guestA)) {
            if (table2.has(guestB)) {
                return false
            }
            table1.add(guestB)
        } 
        else if (table1.has(guestB)) {
            table2.add(guestA)
        } 
        else if (table2.has(guestB)) {
            table1.add(guestA)
        } 
        else {
            table1.add(guestA)
            table2.add(guestB)
        }
    }
    guests
    return true
}