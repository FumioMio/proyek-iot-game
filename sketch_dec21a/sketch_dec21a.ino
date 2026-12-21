const int trig_pin = D7;
const int echo_pin = D8;
const int ldr_pin = D5;
const int sound_pin = A0;

void setup() {
  pinMode(trig_pin, OUTPUT);
  pinMode(echo_pin, INPUT);
  pinMode(ldr_pin, INPUT);

  Serial.begin(115200);
}

float readDist() {
  float result;

  digitalWrite(trig_pin, LOW);
  delayMicroseconds(2);
  digitalWrite(trig_pin, HIGH);
  delayMicroseconds(10);
  digitalWrite(trig_pin, LOW);

  long duration = pulseIn(echo_pin, HIGH, 30000);

  if (duration == 0) return -1;

  result = (duration * 0.0343) / 2.0;

  return result;
}

unsigned long time_passed = 0;
const long read_interval = 300;

float distance_cm = 0;
int sound_val = 0;

void loop() {
  int light_stat = digitalRead(ldr_pin);

  unsigned long time = millis();
  if (time - time_passed >= read_interval){
    time_passed = time;

    distance_cm = readDist();
    sound_val = analogRead(sound_pin);

    Serial.print("{ ");
    Serial.print(" \"light\": ");
    Serial.print(light_stat);
    Serial.print(", \"distance\": ");
    Serial.print(distance_cm);
    Serial.print(", \"sound\": ");
    Serial.print(sound_val);
    Serial.println(" }");

  }

}
