from footymodel.live.namematch import match_team

teams = ["Hull", "Leeds", "Newcastle United", "Tottenham", "Brighton",
         "Everton", "Manchester City", "Manchester United"]
assert match_team("Leeds United", teams) == "Leeds"
assert match_team("Leeds United", ["Newcastle United"]) is None
assert match_team("Hull City", teams) == "Hull"
assert match_team("Tottenham Hotspur", teams) == "Tottenham"
assert match_team("Brighton & Hove Albion", teams) == "Brighton"
assert match_team("Brighton & Hove Albion", ["Brighton and Hove Albion"]) == "Brighton and Hove Albion"
assert match_team("Leeds United", ["Leeds", "Leeds United"]) == "Leeds United"
assert match_team("Everton", teams) == "Everton"
assert match_team("Manchester City", teams) == "Manchester City"
