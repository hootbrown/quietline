"""Loads Quietline's data from CSV files. Later this becomes SQLite."""
import csv


def load_csv(filename):
    rows = []
    with open(filename, newline="") as file:
        for row in csv.DictReader(file):
            rows.append(row)
    return rows


def load_data(folder):
    tables = load_csv(folder + "/tables.csv")
    combinations = load_csv(folder + "/combinations.csv")
    reservations = load_csv(folder + "/reservations.csv")

    for table in tables:
        table["seats"] = int(table["seats"])
        table["max_seats"] = int(table["max_seats"])
    for combo in combinations:
        combo["tables"] = combo["tables"].split(";")
        combo["seats"] = int(combo["seats"])
        combo["max_seats"] = int(combo["max_seats"])
    for booking in reservations:
        booking["party_size"] = int(booking["party_size"])
        booking["slot"] = int(booking["slot"])

    return tables, combinations, reservations