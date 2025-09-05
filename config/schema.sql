CREATE DATABASE IF NOT EXISTS combi;

CREATE TABLE IF NOT EXISTS bukutamu (
  bukutamu_id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(255) NOT NULL,
  identification_number VARCHAR(255) NOT NULL,
  vehicle_number VARCHAR(255) NOT NULL,
  phone VARCHAR(255) NOT NULL,
  institution VARCHAR(255) NOT NULL,
  purpose VARCHAR(255) NOT NULL,
  meeting_with VARCHAR(255) NOT NULL,
  date DATE,
  time_in TIME,
  time_out TIME
);

CREATE TABLE IF NOT EXISTS izin (
  izin_id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(255) NOT NULL,
  department VARCHAR(255) NOT NULL,
  purpose VARCHAR(255) NOT NULL,
  approved_by VARCHAR(255) NOT NULL,
  date DATE,
  time_in TIME,
  time_out TIME
);
INSERT INTO bukutamu (name, identification_number, vehicle_number, phone, institution, purpose, meeting_with, date, time_in, time_out) VALUES
  ('johndoe', '3273040303000004', 'D2316JN', '081546172173', 'unjani', 'rapat dengan produksi', 'bapak combi', '2024-04-15', '03:20', '04:21');

INSERT INTO izin (name, department, purpose, approved_by, date, time_in, time_out) VALUES
  ('johndoe', 'IT', 'rapat dengan produksi', 'pak duki', '2024-04-15', '03:20', '04:21');